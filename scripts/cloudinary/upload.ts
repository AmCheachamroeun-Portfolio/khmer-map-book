import fs from 'node:fs';
import path from 'node:path';
import {
  CHECKPOINT_JSON_PATH,
  MANIFEST_JSON_PATH,
  PROJECT_NAMESPACE,
  REPO_ROOT,
  assertValidKmbAssetTarget,
  atomicWriteJson,
  cloudinary,
  configureCloudinary,
  detectFolderMode,
  formatBytes,
  formatMbDecimal,
  isLicenseApprovedForMigration,
  redactSecrets,
} from './config.ts';
import type { CloudinaryManifestEntry, CloudinaryMigrationManifest } from './types.ts';

interface RemoteResourceSummary {
  asset_id: string;
  public_id: string;
  asset_folder?: string;
  version: number;
  secure_url: string;
  bytes: number;
  width: number;
  height: number;
  format: string;
  context?: { custom?: Record<string, string> };
}

interface CliOptions {
  dryRun: boolean;
  concurrency: number;
  limit: number | null;
  category: string | null;
}

function parseArgs(argv: string[]): CliOptions {
  let dryRun = false;
  let concurrency = 3;
  let limit: number | null = null;
  let category: string | null = null;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--concurrency' && argv[i + 1]) {
      concurrency = Math.max(1, Math.min(5, Number(argv[++i]) || 3));
    } else if (arg === '--limit' && argv[i + 1]) {
      const n = Number(argv[++i]);
      if (Number.isFinite(n) && n > 0) limit = Math.floor(n);
    } else if (arg === '--category' && argv[i + 1]) {
      category = argv[++i];
    }
  }

  return { dryRun, concurrency, limit, category };
}

function sanitizeContextValue(val: string | null | undefined, maxLen = 220): string {
  if (!val) return '';
  return val
    .replace(/[|=]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

async function listExistingKmbResources(): Promise<Map<string, RemoteResourceSummary>> {
  const existing = new Map<string, RemoteResourceSummary>();
  let nextCursor: string | undefined;

  do {
    const res = (await cloudinary.api.resources({
      type: 'upload',
      resource_type: 'image',
      prefix: `${PROJECT_NAMESPACE}/`,
      max_results: 500,
      context: true,
      next_cursor: nextCursor,
    })) as { resources?: RemoteResourceSummary[]; next_cursor?: string };

    for (const r of res.resources ?? []) {
      existing.set(r.public_id, r);
    }
    nextCursor = res.next_cursor;
  } while (nextCursor);

  return existing;
}

async function ensureRequiredFolders(folders: string[]): Promise<void> {
  const uniqueFolders = [...new Set(folders)].sort();
  for (const folder of uniqueFolders) {
    if (!folder.startsWith(`${PROJECT_NAMESPACE}/`)) {
      throw new Error(`Refusing to create folder outside project namespace: ${folder}`);
    }
    await withRetry(
      async () => {
        await cloudinary.api.create_folder(folder);
      },
      `create_folder(${folder})`,
      3,
    );
  }
}

async function withRetry<T>(fn: () => Promise<T>, label: string, maxAttempts = 5): Promise<T> {
  let attempt = 0;
  let lastErr: unknown;

  while (attempt < maxAttempts) {
    attempt++;
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const httpCode =
        (err as { http_code?: number; error?: { http_code?: number } })?.http_code ??
        (err as { error?: { http_code?: number } })?.error?.http_code;

      // Never retry non-transient 400/401/403/409 errors
      if (httpCode && [400, 401, 403, 404, 409].includes(httpCode)) {
        throw err;
      }

      if (attempt >= maxAttempts) break;
      const delayMs = Math.min(30_000, 1000 * 2 ** (attempt - 1) + Math.floor(Math.random() * 400));
      console.warn(
        `  [retry ${attempt}/${maxAttempts - 1}] ${label} failed (${httpCode ?? 'network'}). Waiting ${delayMs}ms...`,
      );
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }

  throw lastErr;
}

function updateManifestSummary(manifest: CloudinaryMigrationManifest): void {
  const statusCounts: Record<string, number> = {};
  const verificationCounts: Record<string, number> = {};
  for (const a of manifest.assets) {
    statusCounts[a.migrationStatus] = (statusCounts[a.migrationStatus] ?? 0) + 1;
    verificationCounts[a.verificationStatus] = (verificationCounts[a.verificationStatus] ?? 0) + 1;
  }
  manifest.summary.statusCounts = statusCounts;
  manifest.summary.verificationCounts = verificationCounts;
  manifest.updatedAt = new Date().toISOString();
}

function persistProgress(manifest: CloudinaryMigrationManifest, checkpointNote: string): void {
  updateManifestSummary(manifest);
  atomicWriteJson(MANIFEST_JSON_PATH, manifest);
  atomicWriteJson(CHECKPOINT_JSON_PATH, {
    updatedAt: manifest.updatedAt,
    note: checkpointNote,
    statusCounts: manifest.summary.statusCounts,
    uploadedPublicIds: manifest.assets
      .filter((a) => a.migrationStatus === 'uploaded' || a.migrationStatus === 'skipped-existing')
      .map((a) => a.cloudinaryPublicId),
  });
}

async function runUpload() {
  const opts = parseArgs(process.argv.slice(2));
  const envCfg = configureCloudinary();

  if (!fs.existsSync(MANIFEST_JSON_PATH)) {
    throw new Error(
      `Migration manifest not found at ${MANIFEST_JSON_PATH}. Run "pnpm cloudinary:inventory" first.`,
    );
  }

  const manifest = JSON.parse(
    fs.readFileSync(MANIFEST_JSON_PATH, 'utf-8'),
  ) as CloudinaryMigrationManifest;

  const folderMode = await detectFolderMode();
  manifest.folderMode = folderMode;

  const usageLimits = (await cloudinary.api.usage()) as {
    media_limits?: { image_max_size_bytes?: number; image_max_px?: number };
  };
  const maxImageBytes = usageLimits.media_limits?.image_max_size_bytes ?? 10_485_760;
  const maxImagePx = usageLimits.media_limits?.image_max_px ?? 25_000_000;

  console.log(
    `=== Khmer Map Book — Cloudinary Upload ${opts.dryRun ? '(DRY RUN — NO WRITES)' : '(LIVE UPLOAD)'} ===`,
  );
  console.log(`Cloud Name:        ${envCfg.cloudName}`);
  console.log(`Namespace:         ${PROJECT_NAMESPACE}/`);
  console.log(`Folder Mode:       ${folderMode}`);
  console.log(`Concurrency:       ${opts.concurrency}`);
  if (opts.category) console.log(`Category Filter:   ${opts.category}`);
  if (opts.limit) console.log(`Batch Limit:       ${opts.limit}`);

  // Read-only check of existing remote assets under khmer-map-book/
  const existingRemote = await listExistingKmbResources();
  console.log(`Existing remote KMB assets: ${existingRemote.size}`);

  // Validate ALL manifest entries before uploading a single byte
  const seenPublicIds = new Set<string>();
  const seenShas = new Set<string>();
  const validationErrors: string[] = [];

  for (const entry of manifest.assets) {
    try {
      assertValidKmbAssetTarget(
        entry.cloudinaryAssetFolder,
        entry.cloudinaryPublicId,
        entry.cloudinaryAssetName,
      );
    } catch (err) {
      validationErrors.push(`${entry.assetId}: ${(err as Error).message}`);
    }

    if (seenPublicIds.has(entry.cloudinaryPublicId)) {
      validationErrors.push(`Duplicate publicId in manifest: ${entry.cloudinaryPublicId}`);
    }
    seenPublicIds.add(entry.cloudinaryPublicId);

    if (seenShas.has(entry.sha256)) {
      validationErrors.push(`Duplicate SHA-256 among canonical assets: ${entry.assetId}`);
    }
    seenShas.add(entry.sha256);

    const absPath = path.join(REPO_ROOT, entry.originalLocalPath);
    const alreadyUploaded =
      existingRemote.has(entry.cloudinaryPublicId) ||
      entry.migrationStatus === 'uploaded' ||
      entry.migrationStatus === 'skipped-existing';
    if (!alreadyUploaded && !fs.existsSync(absPath)) {
      validationErrors.push(`Missing local file for pending upload: ${entry.originalLocalPath}`);
    }
    if (!entry.licenseApproved || !isLicenseApprovedForMigration(entry.license)) {
      validationErrors.push(`Unapproved license on ${entry.assetId}: ${entry.license}`);
    }
    if (entry.fileSizeBytes > maxImageBytes) {
      validationErrors.push(
        `File exceeds Cloudinary image size limit (${formatBytes(entry.fileSizeBytes)} > ${formatBytes(maxImageBytes)}): ${entry.originalLocalPath}`,
      );
    }
    const px = (entry.width ?? 0) * (entry.height ?? 0);
    if (px > maxImagePx) {
      validationErrors.push(
        `Image exceeds Cloudinary pixel limit (${px} > ${maxImagePx}): ${entry.originalLocalPath}`,
      );
    }
  }

  if (validationErrors.length > 0) {
    console.error(`\nPreflight validation FAILED (${validationErrors.length} error(s)):`);
    for (const e of validationErrors.slice(0, 25)) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`Preflight checks:  PASS (${manifest.assets.length}/${manifest.assets.length} canonical assets valid)`);

  const candidates = manifest.assets.filter((entry) => {
    if (opts.category && entry.category !== opts.category && entry.subCategory !== opts.category) {
      return false;
    }
    return true;
  });

  const plannedUploads: CloudinaryManifestEntry[] = [];
  const alreadyRemote: CloudinaryManifestEntry[] = [];
  const remoteConflicts: Array<{ entry: CloudinaryManifestEntry; reason: string }> = [];

  for (const entry of candidates) {
    const remote = existingRemote.get(entry.cloudinaryPublicId);
    if (remote) {
      const remoteSha = remote.context?.custom?.sha256;
      if (remoteSha && remoteSha !== entry.sha256) {
        remoteConflicts.push({
          entry,
          reason: `Remote SHA-256 (${remoteSha.slice(0, 12)}) differs from local (${entry.sha256.slice(0, 12)}) — overwrite is disabled.`,
        });
      } else {
        alreadyRemote.push(entry);
      }
    } else if (entry.migrationStatus !== 'uploaded') {
      plannedUploads.push(entry);
    }
  }

  const batch = opts.limit ? plannedUploads.slice(0, opts.limit) : plannedUploads;
  const foldersNeeded = [...new Set(batch.map((b) => b.cloudinaryAssetFolder))].sort();
  const batchBytes = batch.reduce((s, b) => s + b.fileSizeBytes, 0);

  if (opts.dryRun) {
    console.log('\n--- Dry-Run Summary (Zero Cloudinary Write Operations Executed) ---');
    console.log(`Total canonical assets checked:  ${candidates.length}`);
    console.log(`Ready to upload:                 ${batch.length} (${formatBytes(batchBytes)} / ${formatMbDecimal(batchBytes)})`);
    console.log(`Already present remotely:        ${alreadyRemote.length}`);
    console.log(`Remote hash conflicts:           ${remoteConflicts.length}`);
    console.log(`Folders to create in Stage B:    ${foldersNeeded.length}`);
    for (const folder of foldersNeeded) {
      const count = batch.filter((b) => b.cloudinaryAssetFolder === folder).length;
      const bytes = batch
        .filter((b) => b.cloudinaryAssetFolder === folder)
        .reduce((s, b) => s + b.fileSizeBytes, 0);
      console.log(`  - ${folder.padEnd(54)} ${String(count).padStart(3)} assets (${formatBytes(bytes)})`);
    }
    console.log('\nSample proposed local-to-public-ID mappings (first 12):');
    for (const sample of batch.slice(0, 12)) {
      console.log(`  ${sample.originalLocalPath}`);
      console.log(`    -> ${sample.cloudinaryPublicId}`);
    }
    if (remoteConflicts.length > 0) {
      console.error('\nRemote conflicts detected:');
      for (const c of remoteConflicts) {
        console.error(`  - ${c.entry.cloudinaryPublicId}: ${c.reason}`);
      }
      process.exit(1);
    }
    console.log('\nDry-run status: PASSED (0 errors, 0 remote writes performed).');
    return;
  }

  if (remoteConflicts.length > 0) {
    console.error(
      `Aborting live upload due to ${remoteConflicts.length} remote SHA-256 conflict(s).`,
    );
    for (const c of remoteConflicts) {
      console.error(`  - ${c.entry.cloudinaryPublicId}: ${c.reason}`);
    }
    process.exit(1);
  }

  // Sync already-present remote assets into manifest without re-uploading
  for (const entry of alreadyRemote) {
    const remote = existingRemote.get(entry.cloudinaryPublicId)!;
    entry.cloudinaryAssetId = remote.asset_id;
    entry.version = remote.version;
    entry.secureUrl = remote.secure_url;
    entry.migrationStatus = 'skipped-existing';
    entry.verificationStatus = 'verified';
    entry.verifiedAt = new Date().toISOString();
    entry.lastError = null;
  }
  if (alreadyRemote.length > 0) {
    persistProgress(manifest, `Synced ${alreadyRemote.length} already-existing remote assets`);
  }

  if (batch.length === 0) {
    console.log('All selected canonical assets are already present on Cloudinary. Nothing to upload.');
    return;
  }

  // Create only the required folders under khmer-map-book/
  console.log(`\nEnsuring ${foldersNeeded.length} required folders exist...`);
  await ensureRequiredFolders(foldersNeeded);

  let uploadedCount = 0;
  let failedCount = 0;
  let interrupted = false;
  const onSignal = () => {
    if (!interrupted) {
      interrupted = true;
      console.warn('\nInterrupt received — finishing active upload(s) and saving checkpoint...');
    }
  };
  process.on('SIGINT', onSignal);
  process.on('SIGTERM', onSignal);

  let cursor = 0;
  async function worker() {
    while (cursor < batch.length && !interrupted) {
      const idx = cursor++;
      const entry = batch[idx];
      const absPath = path.join(REPO_ROOT, entry.originalLocalPath);

      try {
        const result = await withRetry(
          async () => {
            const uploadOptions: Record<string, unknown> = {
              resource_type: 'image',
              public_id: entry.cloudinaryPublicId,
              display_name: entry.cloudinaryAssetName,
              overwrite: false,
              unique_filename: false,
              use_filename: false,
              tags: ['khmer-map-book', 'kmb', entry.category, entry.subCategory],
              context: {
                project: 'khmer-map-book',
                asset_id: sanitizeContextValue(entry.assetId),
                local_path: sanitizeContextValue(entry.originalLocalPath),
                sha256: entry.sha256,
                license: sanitizeContextValue(entry.license),
                photographer: sanitizeContextValue(entry.attribution),
                source: sanitizeContextValue(entry.sourceOrganization),
                source_url: sanitizeContextValue(entry.sourceUrl),
                ...(entry.licenseUrl && { license_url: sanitizeContextValue(entry.licenseUrl) }),
                ...(entry.photographerUrl && { photographer_url: sanitizeContextValue(entry.photographerUrl) }),
                ...(entry.capturedDate && { captured_date: entry.capturedDate }),
                ...(entry.publishedDate && { published_date: entry.publishedDate }),
                ...(entry.originalSha256 && { original_sha256: entry.originalSha256 }),
              },
            };

            if (folderMode === 'dynamic') {
              uploadOptions.asset_folder = entry.cloudinaryAssetFolder;
            }

            return (await cloudinary.uploader.upload(absPath, uploadOptions)) as unknown as {
              asset_id?: string;
              public_id: string;
              version: number;
              secure_url: string;
              existing?: boolean;
            };
          },
          entry.cloudinaryPublicId,
        );

        entry.cloudinaryAssetId = result.asset_id ?? null;
        entry.version = result.version;
        entry.secureUrl = result.secure_url;
        entry.migrationStatus = result.existing ? 'skipped-existing' : 'uploaded';
        entry.verificationStatus = 'verified';
        entry.uploadedAt = new Date().toISOString();
        entry.verifiedAt = entry.uploadedAt;
        entry.lastError = null;
        uploadedCount++;

        persistProgress(manifest, `Uploaded ${uploadedCount}/${batch.length}`);
        console.log(
          `  [${uploadedCount + failedCount}/${batch.length}] ${result.existing ? 'SKIP-EXISTING' : 'UPLOADED'} ${entry.cloudinaryPublicId}`,
        );
      } catch (err) {
        failedCount++;
        const safeErr = redactSecrets(err instanceof Error ? err.message : String(err));
        entry.migrationStatus = 'failed';
        entry.lastError = safeErr;
        persistProgress(manifest, `Failed ${entry.cloudinaryPublicId}`);
        console.error(
          `  [${uploadedCount + failedCount}/${batch.length}] FAILED ${entry.cloudinaryPublicId}: ${safeErr}`,
        );
      }
    }
  }

  const workers = Array.from({ length: opts.concurrency }, () => worker());
  await Promise.all(workers);

  process.off('SIGINT', onSignal);
  process.off('SIGTERM', onSignal);

  console.log('\n=== Upload Batch Summary ===');
  console.log(`Uploaded:         ${uploadedCount}`);
  console.log(`Skipped existing: ${alreadyRemote.length}`);
  console.log(`Failed:           ${failedCount}`);
  console.log(`Interrupted:      ${interrupted ? 'Yes (re-run pnpm cloudinary:upload to resume)' : 'No'}`);

  if (failedCount > 0) process.exit(1);
}

runUpload().catch((err) => {
  const msg = err instanceof Error ? err.message : String(err);
  console.error('Cloudinary upload script failed:', redactSecrets(msg));
  process.exit(1);
});
