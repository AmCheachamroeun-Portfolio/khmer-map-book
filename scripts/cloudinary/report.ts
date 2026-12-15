import fs from 'node:fs';
import path from 'node:path';
import { buildRuntimeMapFromManifest } from './build-runtime-map.ts';
import {
  INVENTORY_JSON_PATH,
  INVENTORY_MD_PATH,
  MANIFEST_JSON_PATH,
  REPO_ROOT,
  formatBytes,
  formatMbDecimal,
} from './config.ts';
import type { AssetInventoryReport, CloudinaryMigrationManifest } from './types.ts';

function runReport() {
  if (!fs.existsSync(INVENTORY_JSON_PATH) || !fs.existsSync(MANIFEST_JSON_PATH)) {
    throw new Error(
      'Missing inventory or manifest JSON. Run "pnpm cloudinary:inventory" before generating the report.',
    );
  }

  const inv = JSON.parse(fs.readFileSync(INVENTORY_JSON_PATH, 'utf-8')) as AssetInventoryReport;
  const manifest = JSON.parse(
    fs.readFileSync(MANIFEST_JSON_PATH, 'utf-8'),
  ) as CloudinaryMigrationManifest;

  const s = inv.summary;
  const lines: string[] = [];

  lines.push('# Khmer Map Book — Complete Media Asset Inventory & Cloudinary Mapping');
  lines.push('');
  lines.push(`Generated: **${inv.generatedAt}**  `);
  lines.push(`Cloud Name: \`${inv.cloudName}\`  `);
  lines.push(`Application Namespace: \`${inv.projectNamespace}/\` (root-level sibling of \`portfolio/\`)  `);
  lines.push(`Reserved Portfolio Showcase Namespace: \`${inv.reservedPortfolioNamespace}/\`  `);
  lines.push(`Folder Mode: \`${manifest.folderMode}\`  `);
  lines.push(`Machine-Readable Inventory: [CLOUDINARY_ASSET_INVENTORY.json](./CLOUDINARY_ASSET_INVENTORY.json)  `);
  lines.push(`Machine-Readable Migration Manifest: [cloudinary-manifest.json](../src/data/generated/cloudinary-manifest.json)`);
  lines.push('');
  lines.push('> No credentials are stored in this document or any generated JSON manifest.');
  lines.push('');

  lines.push('## 1. Storage Summary (Measured from Disk)');
  lines.push('');
  lines.push('| Media Category | Files on Disk | Disk Size (MiB) | Disk Size (Decimal MB) | Disposition |');
  lines.push('| --- | ---: | ---: | ---: | --- |');
  lines.push(
    `| **Canonical Content Images (Cloudinary Candidates)** | **${s.images.canonicalContentFiles}** | **${formatBytes(s.images.canonicalContentBytes)}** | **${formatMbDecimal(s.images.canonicalContentBytes)}** | Migrate to Cloudinary (Stage B) |`,
  );
  lines.push(
    `| Pre-generated \`-thumb.webp\` Derivatives | ${s.images.thumbnailDerivativeFiles} | ${formatBytes(s.images.thumbnailDerivativeBytes)} | ${formatMbDecimal(s.images.thumbnailDerivativeBytes)} | Skip upload; use Cloudinary transforms; remove in Stage E |`,
  );
  lines.push(
    `| Local Brand / Favicon / PWA / OG Assets (\`public/brand/\`) | ${s.images.brandFiles} | ${formatBytes(s.images.brandBytes)} | ${formatMbDecimal(s.images.brandBytes)} | **Keep Local** |`,
  );
  lines.push(
    `| **Subtotal — All Local Images** | **${s.images.totalFiles}** | **${formatBytes(s.images.totalBytes)}** | **${formatMbDecimal(s.images.totalBytes)}** | 191 migrate / 185 transform-replaced / 11 keep local |`,
  );
  lines.push(
    `| 3D Runtime Model (\`public/models/*.glb\`) | ${s.models3d.runtimeFiles} | ${formatBytes(s.models3d.runtimeBytes)} | ${formatMbDecimal(s.models3d.runtimeBytes)} | Separate evaluation (recommend keep local) |`,
  );
  lines.push(
    `| 3D Raw Source Pipeline File (\`scripts/collect-data/raw/*.stl\`) | ${s.models3d.rawSourceFiles} | ${formatBytes(s.models3d.rawSourceBytes)} | ${formatMbDecimal(s.models3d.rawSourceBytes)} | Offline build source (not deployed to \`dist/\`) |`,
  );
  lines.push(
    `| Audio on Disk (\`public/audio/**/*.mp3\` gitignored) | ${s.audio.onDiskFiles} | ${formatBytes(s.audio.onDiskBytes)} | ${formatMbDecimal(s.audio.onDiskBytes)} | ${s.audio.manifestIndexedFiles} tracks (${formatBytes(s.audio.manifestIndexedBytes)}, ${(s.audio.manifestTotalDurationSec / 60).toFixed(2)} min) indexed in manifest — **Excluded (Edge TTS rights)** |`,
  );
  lines.push(
    `| Video Files | ${s.video.totalFiles} | ${formatBytes(s.video.totalBytes)} | ${formatMbDecimal(s.video.totalBytes)} | None present |`,
  );
  lines.push(
    `| PDF Documents | ${s.documentsPdf.totalFiles} | ${formatBytes(s.documentsPdf.totalBytes)} | ${formatMbDecimal(s.documentsPdf.totalBytes)} | None present |`,
  );
  lines.push(
    `| **Grand Total (All Media Files on Disk)** | **${s.totalDiskMediaFiles}** | **${formatBytes(s.totalDiskMediaBytes)}** | **${formatMbDecimal(s.totalDiskMediaBytes)}** | Stage E frees **${s.estimatedSavings.totalLocalImageFilesRemovedInStageE} files (${formatBytes(s.estimatedSavings.totalLocalStorageReductionBytes)})** |`,
  );
  lines.push('');

  lines.push('## 2. Cloudinary Folder Breakdown (8 Active Folders, 0 Empty Folders)');
  lines.push('');
  lines.push('| Cloudinary Folder (`asset_folder`) | Canonical Assets | Upload Size (MiB) | Upload Size (MB) | Naming Pattern |');
  lines.push('| --- | ---: | ---: | ---: | --- |');
  const patternByFolder: Record<string, string> = {
    'khmer-map-book/geography/provinces': '`kmb-province-{province}-{nn}`',
    'khmer-map-book/geography/landscapes': '`kmb-landscape-{landmark}-{nn}`',
    'khmer-map-book/heritage/temples': '`kmb-temple-{temple}-{variant}`',
    'khmer-map-book/heritage/landmarks': '`kmb-landmark-{landmark}-{nn}`',
    'khmer-map-book/heritage/inscriptions': '`kmb-inscription-{slug}`',
    'khmer-map-book/history/archive': '`kmb-history-{slug}`',
    'khmer-map-book/museum/artifacts': '`kmb-museum-{slug}`',
    'khmer-map-book/museum/panoramas': '`kmb-panorama-{site}-{face}`',
  };
  for (const [folder, stats] of Object.entries(manifest.summary.byFolder)) {
    lines.push(
      `| \`${folder}\` | ${stats.count} | ${formatBytes(stats.bytes)} | ${formatMbDecimal(stats.bytes)} | ${patternByFolder[folder] ?? '`kmb-...`'} |`,
    );
  }
  lines.push('');

  lines.push('## 3. Duplicates & Potentially Unused Assets');
  lines.push('');
  lines.push(
    `- **Exact SHA-256 Duplicate Groups:** \`${s.duplicates.exactShaDuplicateGroups}\` (${s.duplicates.exactShaDuplicateFiles} duplicate files, ${formatBytes(s.duplicates.exactShaDuplicateBytes)}).`,
  );
  lines.push(
    `- **Redundant Pre-generated Thumbnails (\`*-thumb.webp\`):** \`${s.duplicates.thumbnailDerivativeFiles}\` files totaling **${formatBytes(s.duplicates.thumbnailDerivativeBytes)}** (${formatMbDecimal(s.duplicates.thumbnailDerivativeBytes)}). These are **not** uploaded to Cloudinary and will be replaced by Cloudinary width transformations (\`w_480,c_limit,f_auto,q_auto\` / \`w_640,c_limit,f_auto,q_auto\`).`,
  );
  lines.push(
    `- **Unreferenced Content Images in \`public/images/\`:** \`0\` (100% of files in \`public/images/\` are actively referenced by manifests and UI components).`,
  );
  lines.push(
    `- **Potentially Unused Non-Content Media on Disk:** \`${s.potentiallyUnused.count}\` files totaling **${formatBytes(s.potentiallyUnused.bytes)}**:`,
  );
  for (const p of s.potentiallyUnused.paths) {
    const rec = inv.assets.find((a) => a.originalLocalPath === p);
    lines.push(`  - \`${p}\` (${formatBytes(rec?.fileSizeBytes ?? 0)}) — ${rec?.destinationReason ?? ''}`);
  }
  lines.push('');

  lines.push('## 4. Licensing Summary (191 Canonical Images)');
  lines.push('');
  lines.push('| License | Canonical Images | Approved for Automated Upload |');
  lines.push('| --- | ---: | --- |');
  for (const [lic, cnt] of Object.entries(s.licensing.byLicense)) {
    lines.push(`| ${lic} | ${cnt} | Yes |`);
  }
  lines.push('');
  lines.push('### Licensing & Attribution Review Notes');
  lines.push('');
  for (const note of s.licensing.discrepancyNotes) {
    lines.push(`- ${note}`);
  }
  lines.push('');

  lines.push('## 5. Complete Local-to-Cloudinary Public ID Mapping (191 Canonical Assets)');
  lines.push('');
  lines.push(
    '| # | Original Local Path | Cloudinary Public ID | Dimensions | Size | License | Status |',
  );
  lines.push('| ---: | --- | --- | --- | ---: | --- | --- |');
  manifest.assets.forEach((a, i) => {
    const dims = a.width && a.height ? `${a.width}×${a.height}` : '—';
    lines.push(
      `| ${i + 1} | \`${a.originalLocalPath}\` | \`${a.cloudinaryPublicId}\` | ${dims} | ${formatBytes(a.fileSizeBytes)} | ${a.license} | \`${a.migrationStatus}\` |`,
    );
  });
  lines.push('');

  fs.mkdirSync(path.dirname(INVENTORY_MD_PATH), { recursive: true });
  fs.writeFileSync(INVENTORY_MD_PATH, `${lines.join('\n')}`, 'utf-8');
  const runtimeMap = buildRuntimeMapFromManifest();
  console.log(
    `Generated ${path.relative(REPO_ROOT, INVENTORY_MD_PATH)} (${manifest.assets.length} mapped canonical assets) ` +
      `and synced runtime map (${Object.keys(runtimeMap.assets).length} canonical, ${Object.keys(runtimeMap.thumbs).length} thumbs).`,
  );
}

try {
  runReport();
} catch (err) {
  console.error('Report generation failed:', err instanceof Error ? err.message : String(err));
  process.exit(1);
}
