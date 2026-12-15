import fs from 'node:fs';
import {
  ASSET_PREFIX,
  MANIFEST_JSON_PATH,
  PROJECT_NAMESPACE,
  atomicWriteJson,
  cloudinary,
  configureCloudinary,
  redactSecrets,
} from './config.ts';
import type { CloudinaryMigrationManifest } from './types.ts';

interface RemoteResource {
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

async function listAllKmbRemote(): Promise<RemoteResource[]> {
  const all: RemoteResource[] = [];
  let nextCursor: string | undefined;

  do {
    const res = (await cloudinary.api.resources({
      type: 'upload',
      resource_type: 'image',
      prefix: `${PROJECT_NAMESPACE}/`,
      max_results: 500,
      context: true,
      next_cursor: nextCursor,
    })) as { resources?: RemoteResource[]; next_cursor?: string };

    if (res.resources) all.push(...res.resources);
    nextCursor = res.next_cursor;
  } while (nextCursor);

  return all;
}

async function runVerify() {
  const checkHttp = process.argv.includes('--check-http');
  configureCloudinary();

  if (!fs.existsSync(MANIFEST_JSON_PATH)) {
    throw new Error(`Manifest not found at ${MANIFEST_JSON_PATH}. Run pnpm cloudinary:inventory first.`);
  }

  const manifest = JSON.parse(
    fs.readFileSync(MANIFEST_JSON_PATH, 'utf-8'),
  ) as CloudinaryMigrationManifest;

  const remoteList = await listAllKmbRemote();
  const remoteByPublicId = new Map<string, RemoteResource>();
  for (const r of remoteList) {
    remoteByPublicId.set(r.public_id, r);
  }

  let verified = 0;
  let missing = 0;
  let mismatch = 0;
  let httpFailed = 0;
  const issues: string[] = [];

  for (const entry of manifest.assets) {
    const remote = remoteByPublicId.get(entry.cloudinaryPublicId);
    if (!remote) {
      entry.verificationStatus = entry.migrationStatus === 'planned' ? 'pending' : 'missing';
      missing++;
      continue;
    }

    const folderMatches =
      !remote.asset_folder || remote.asset_folder === entry.cloudinaryAssetFolder;
    const remoteSha = remote.context?.custom?.sha256;
    const shaMatches = !remoteSha || remoteSha === entry.sha256;

    if (!folderMatches || !shaMatches) {
      entry.verificationStatus = 'mismatch';
      mismatch++;
      issues.push(
        `${entry.cloudinaryPublicId}: folderMatch=${folderMatches} (remote=${remote.asset_folder}), shaMatch=${shaMatches}`,
      );
      continue;
    }

    if (checkHttp) {
      try {
        const resp = await fetch(remote.secure_url, { method: 'HEAD' });
        if (!resp.ok) {
          httpFailed++;
          entry.verificationStatus = 'mismatch';
          issues.push(`${entry.cloudinaryPublicId}: HTTP HEAD ${resp.status}`);
          continue;
        }
      } catch (err) {
        httpFailed++;
        entry.verificationStatus = 'mismatch';
        issues.push(`${entry.cloudinaryPublicId}: HTTP HEAD error ${(err as Error).message}`);
        continue;
      }
    }

    entry.cloudinaryAssetId = remote.asset_id;
    entry.version = remote.version;
    entry.secureUrl = remote.secure_url;
    entry.verificationStatus = 'verified';
    entry.verifiedAt = new Date().toISOString();
    verified++;
  }

  // Check for any unexpected remote assets under portfolio/khmer-map-book/
  const manifestPublicIds = new Set(manifest.assets.map((a) => a.cloudinaryPublicId));
  const orphanedRemote = remoteList.filter((r) => !manifestPublicIds.has(r.public_id));
  const invalidRemoteNames = remoteList.filter((r) => {
    const basename = r.public_id.split('/').pop() ?? '';
    return !basename.startsWith(ASSET_PREFIX);
  });

  const verificationCounts: Record<string, number> = {};
  for (const a of manifest.assets) {
    verificationCounts[a.verificationStatus] = (verificationCounts[a.verificationStatus] ?? 0) + 1;
  }
  manifest.summary.verificationCounts = verificationCounts;
  manifest.updatedAt = new Date().toISOString();
  atomicWriteJson(MANIFEST_JSON_PATH, manifest);

  console.log('=== Khmer Map Book — Cloudinary Verification Report ===');
  console.log(`Manifest canonical assets:  ${manifest.assets.length}`);
  console.log(`Remote KMB assets found:    ${remoteList.length}`);
  console.log(`Verified:                   ${verified}`);
  console.log(`Missing / not yet uploaded: ${missing}`);
  console.log(`Mismatches:                 ${mismatch}`);
  if (checkHttp) console.log(`HTTP HEAD failures:         ${httpFailed}`);
  console.log(`Orphaned remote assets:     ${orphanedRemote.length}`);
  console.log(`Invalid remote names:       ${invalidRemoteNames.length}`);

  if (issues.length > 0) {
    console.error('\nVerification issues:');
    for (const i of issues) console.error(`  - ${i}`);
  }
  if (orphanedRemote.length > 0) {
    console.warn('\nRemote assets under portfolio/khmer-map-book/ not in manifest:');
    for (const o of orphanedRemote) console.warn(`  - ${o.public_id}`);
  }

  if (mismatch > 0 || httpFailed > 0 || invalidRemoteNames.length > 0) {
    process.exit(1);
  }
}

runVerify().catch((err) => {
  const msg = err instanceof Error ? err.message : String(err);
  console.error('Cloudinary verify failed:', redactSecrets(msg));
  process.exit(1);
});
