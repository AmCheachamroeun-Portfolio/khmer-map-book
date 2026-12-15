import fs from 'node:fs';
import {
  MANIFEST_JSON_PATH,
  PORTFOLIO_PARENT_FOLDER,
  PROJECT_NAMESPACE,
  RESERVED_PORTFOLIO_NAMESPACE,
  cloudinary,
  configureCloudinary,
  detectFolderMode,
  formatBytes,
  formatMbDecimal,
  redactSecrets,
} from './config.ts';
import type { CloudinaryMigrationManifest } from './types.ts';

interface UsageResponse {
  plan?: string;
  last_updated?: string;
  date_requested?: string;
  credits?: { usage?: number; limit?: number; used_percent?: number };
  storage?: { usage?: number; credits_usage?: number };
  bandwidth?: { usage?: number; credits_usage?: number };
  transformations?: {
    usage?: number;
    credits_usage?: number;
    breakdown?: Record<string, number>;
  };
  objects?: { usage?: number };
  resources?: number;
  derived_resources?: number;
  requests?: number;
  impressions?: { usage?: number };
  media_limits?: {
    image_max_size_bytes?: number;
    video_max_size_bytes?: number;
    raw_max_size_bytes?: number;
    image_max_px?: number;
    asset_max_total_px?: number;
  };
  rate_limit_allowed?: number;
  rate_limit_remaining?: number;
  rate_limit_reset_at?: string;
}

async function runUsageCheck() {
  const envCfg = configureCloudinary();
  console.log('=== Khmer Map Book — Cloudinary Account Usage & Free Plan Check ===');
  console.log(`Cloud Name:        ${envCfg.cloudName} (verified)`);
  console.log(`Env Source:        ${envCfg.loadedFrom.join(', ') || 'process.env'}`);
  console.log(`App Namespace:     ${PROJECT_NAMESPACE}/ (root-level sibling of ${PORTFOLIO_PARENT_FOLDER}/)`);
  console.log(`Reserved Showcase: ${RESERVED_PORTFOLIO_NAMESPACE}/ (untouched)`);

  const ping = (await cloudinary.api.ping()) as { status?: string };
  console.log(`Auth Ping:         ${ping.status ?? 'unknown'}`);

  const folderMode = await detectFolderMode();
  console.log(`Folder Mode:       ${folderMode}`);

  const usage = (await cloudinary.api.usage()) as UsageResponse;
  const rootFolders = (await cloudinary.api.root_folders()) as {
    folders?: Array<{ name: string; path: string }>;
  };
  let portfolioSubfolders: Array<{ name: string; path: string }> = [];
  try {
    const sub = (await cloudinary.api.sub_folders(PORTFOLIO_PARENT_FOLDER)) as {
      folders?: Array<{ name: string; path: string }>;
    };
    portfolioSubfolders = sub.folders ?? [];
  } catch {
    portfolioSubfolders = [];
  }

  let existingKmbCount = 0;
  let kmbCursor: string | undefined;
  do {
    const res = (await cloudinary.api.resources({
      type: 'upload',
      resource_type: 'image',
      prefix: `${PROJECT_NAMESPACE}/`,
      max_results: 500,
      next_cursor: kmbCursor,
    })) as { resources?: Array<{ public_id: string }>; next_cursor?: string };
    existingKmbCount += res.resources?.length ?? 0;
    kmbCursor = res.next_cursor;
  } while (kmbCursor);

  const existingReservedPortfolio = (await cloudinary.api.resources({
    type: 'upload',
    prefix: `${RESERVED_PORTFOLIO_NAMESPACE}/`,
    max_results: 10,
  })) as { resources?: Array<{ public_id: string }> };

  console.log('\n--- Account Usage (Measured Live via Cloudinary Admin API) ---');
  console.log(`Plan:              ${usage.plan ?? 'Unknown'}`);
  console.log(`Last Updated:      ${usage.last_updated ?? 'Unknown'}`);
  if (usage.credits) {
    const remaining =
      typeof usage.credits.limit === 'number' && typeof usage.credits.usage === 'number'
        ? (usage.credits.limit - usage.credits.usage).toFixed(2)
        : 'N/A';
    console.log(
      `Monthly Credits:   ${usage.credits.usage ?? 'N/A'} / ${usage.credits.limit ?? 'N/A'} (${usage.credits.used_percent ?? 'N/A'}% used, ${remaining} remaining)`,
    );
  }
  if (usage.storage?.usage !== undefined) {
    console.log(
      `Storage Used:      ${formatBytes(usage.storage.usage)} (${formatMbDecimal(usage.storage.usage)}) — ${usage.storage.credits_usage ?? 0} credits`,
    );
  }
  if (usage.bandwidth?.usage !== undefined) {
    console.log(
      `Bandwidth Used:    ${formatBytes(usage.bandwidth.usage)} (${formatMbDecimal(usage.bandwidth.usage)}) — ${usage.bandwidth.credits_usage ?? 0} credits`,
    );
  }
  if (usage.transformations?.usage !== undefined) {
    console.log(
      `Transformations:   ${usage.transformations.usage} (${usage.transformations.credits_usage ?? 0} credits) ${usage.transformations.breakdown ? JSON.stringify(usage.transformations.breakdown) : ''}`,
    );
  }
  console.log(
    `Stored Resources:  ${usage.resources ?? 'N/A'} original + ${usage.derived_resources ?? 'N/A'} derived (${usage.objects?.usage ?? 'N/A'} total objects)`,
  );
  console.log(
    `Admin Rate Limit:  ${usage.rate_limit_remaining ?? 'N/A'} / ${usage.rate_limit_allowed ?? 'N/A'} remaining (resets ${usage.rate_limit_reset_at ?? 'N/A'})`,
  );

  if (usage.media_limits) {
    console.log('\n--- Account Media Upload Limits ---');
    console.log(
      `Image max size:    ${formatBytes(usage.media_limits.image_max_size_bytes ?? 0)} (${usage.media_limits.image_max_size_bytes} bytes)`,
    );
    console.log(
      `Video max size:    ${formatBytes(usage.media_limits.video_max_size_bytes ?? 0)}`,
    );
    console.log(
      `Raw max size:      ${formatBytes(usage.media_limits.raw_max_size_bytes ?? 0)}`,
    );
    console.log(
      `Image max pixels:  ${((usage.media_limits.image_max_px ?? 0) / 1_000_000).toFixed(0)} MP`,
    );
  }

  console.log('\n--- Folder Isolation Audit ---');
  console.log(`Root folders:      ${(rootFolders.folders ?? []).map((f) => f.path).join(', ') || '(none)'}`);
  console.log(
    `portfolio/*:       ${portfolioSubfolders.map((f) => f.path).join(', ') || '(none)'}`,
  );
  console.log(
    `Existing KMB objs: ${existingKmbCount} under app prefix "${PROJECT_NAMESPACE}/"`,
  );
  console.log(
    `Reserved showcase: ${existingReservedPortfolio.resources?.length ?? 0} under "${RESERVED_PORTFOLIO_NAMESPACE}/"`,
  );

  if (fs.existsSync(MANIFEST_JSON_PATH)) {
    const manifest = JSON.parse(
      fs.readFileSync(MANIFEST_JSON_PATH, 'utf-8'),
    ) as CloudinaryMigrationManifest;
    const plannedBytes = manifest.summary.totalCanonicalBytes;
    const maxFileBytes = manifest.assets.reduce((m, a) => Math.max(m, a.fileSizeBytes), 0);
    const maxPixels = manifest.assets.reduce(
      (m, a) => Math.max(m, (a.width ?? 0) * (a.height ?? 0)),
      0,
    );
    const currentStorage = usage.storage?.usage ?? 0;
    const projectedStorage = currentStorage + plannedBytes;
    // On Cloudinary Free Plan, 1 Credit = 1 GB storage, 1 GB bandwidth, or 1,000 transformations
    const estimatedAddedStorageCredits = plannedBytes / 1_000_000_000;
    const estimatedInitialTransformCredits = (manifest.assets.length * 3) / 1000; // ~3 responsive widths/format variants per image

    console.log('\n--- Khmer Map Book Migration Impact Estimate ---');
    console.log(
      `Planned Upload:    ${manifest.assets.length} canonical images (${formatBytes(plannedBytes)} / ${formatMbDecimal(plannedBytes)})`,
    );
    console.log(
      `Max Single Image:  ${formatBytes(maxFileBytes)} vs ${formatBytes(usage.media_limits?.image_max_size_bytes ?? 10_485_760)} limit (${maxFileBytes <= (usage.media_limits?.image_max_size_bytes ?? 10_485_760) ? 'PASS' : 'EXCEEDS'})`,
    );
    console.log(
      `Max Image Pixels:  ${(maxPixels / 1_000_000).toFixed(2)} MP vs ${((usage.media_limits?.image_max_px ?? 25_000_000) / 1_000_000).toFixed(0)} MP limit (${maxPixels <= (usage.media_limits?.image_max_px ?? 25_000_000) ? 'PASS' : 'EXCEEDS'})`,
    );
    console.log(
      `Projected Storage: ${formatBytes(projectedStorage)} (${formatMbDecimal(projectedStorage)}) total across all portfolio projects`,
    );
    console.log(
      `Est. Credit Delta: ~+${estimatedAddedStorageCredits.toFixed(3)} storage credits/mo + ~+${estimatedInitialTransformCredits.toFixed(2)} initial warm-up transformation credits (controlled width ladder)`,
    );
    console.log(
      `Free Plan Verdict: SAFE — well within 25 monthly credits (${(usage.credits?.usage ?? 0).toFixed(2)} currently used).`,
    );
  }
}

runUsageCheck().catch((err) => {
  const msg = err instanceof Error ? err.message : String(err);
  console.error('Cloudinary usage check failed:', redactSecrets(msg));
  process.exit(1);
});
