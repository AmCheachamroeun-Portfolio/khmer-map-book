import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { HISTORICAL_DOCUMENTS } from '../../src/data/heritage-expansion.ts';
import { HISTORICAL_COMPARISONS, HISTORICAL_MEDIA } from '../../src/data/historical-comparisons.ts';
import { LANDMARKS_BY_ID } from '../../src/data/landmarks.ts';
import { MODEL_MANIFEST, PANORAMA_MANIFEST, PHOTO_MANIFEST } from '../../src/data/media.ts';
import { MUSEUM_ARTIFACTS, MUSEUM_MEDIA } from '../../src/data/museum-artifacts.ts';
import {
  ASSET_PREFIX,
  INVENTORY_JSON_PATH,
  MANIFEST_JSON_PATH,
  PROJECT_NAMESPACE,
  REPO_ROOT,
  REQUIRED_CLOUD_NAME,
  RESERVED_PORTFOLIO_NAMESPACE,
  assertValidKmbAssetTarget,
  atomicWriteJson,
  formatBytes,
  formatMbDecimal,
  isLicenseApprovedForMigration,
} from './config.ts';
import type {
  AssetInventoryReport,
  CloudinaryManifestEntry,
  CloudinaryMigrationManifest,
  MediaKind,
  StorageDestination,
} from './types.ts';

const MEDIA_EXTENSIONS: Record<string, MediaKind> = {
  '.jpg': 'image',
  '.jpeg': 'image',
  '.png': 'image',
  '.webp': 'image',
  '.avif': 'image',
  '.gif': 'image',
  '.svg': 'image',
  '.ico': 'image',
  '.mp3': 'audio',
  '.wav': 'audio',
  '.ogg': 'audio',
  '.m4a': 'audio',
  '.mp4': 'video',
  '.webm': 'video',
  '.mov': 'video',
  '.glb': 'model-3d',
  '.gltf': 'model-3d',
  '.stl': 'model-3d',
  '.obj': 'model-3d',
  '.fbx': 'model-3d',
  '.pdf': 'document',
};

const IGNORED_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'dist-ssr',
  '.venv-tts',
  'coverage',
  'playwright-report',
  'test-results',
  'tmp',
]);

const NATURE_LANDMARK_CATEGORIES = new Set([
  'mountain',
  'waterfall',
  'national-park',
  'wildlife',
  'lake',
  'river',
  'island',
  'beach',
  'natural-landscape',
]);

function walkMediaFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkMediaFiles(full, acc);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (MEDIA_EXTENSIONS[ext]) {
        acc.push(path.relative(REPO_ROOT, full).split(path.sep).join('/'));
      }
    }
  }
  return acc;
}

function slugifyKebab(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

function normalizeVariantSuffix(filenameNoExt: string, entityId: string): string {
  const cleanFile = slugifyKebab(filenameNoExt);
  const cleanEntity = slugifyKebab(entityId);
  let suffix = cleanFile;
  if (cleanFile.startsWith(`${cleanEntity}-`)) {
    suffix = cleanFile.slice(cleanEntity.length + 1);
  } else if (cleanFile === cleanEntity) {
    suffix = '01';
  }
  if (/^\d+$/.test(suffix)) {
    return suffix.padStart(2, '0');
  }
  return suffix;
}

async function readImageDimensions(
  absPath: string,
  ext: string,
): Promise<{ width: number | null; height: number | null }> {
  if (ext === '.svg') {
    const svgText = fs.readFileSync(absPath, 'utf-8');
    const vbMatch = svgText.match(/viewBox=["'][\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)["']/i);
    if (vbMatch) {
      return {
        width: Math.round(Number(vbMatch[1])),
        height: Math.round(Number(vbMatch[2])),
      };
    }
    const wMatch = svgText.match(/\bwidth=["']([\d.]+)/i);
    const hMatch = svgText.match(/\bheight=["']([\d.]+)/i);
    return {
      width: wMatch ? Math.round(Number(wMatch[1])) : null,
      height: hMatch ? Math.round(Number(hMatch[1])) : null,
    };
  }

  try {
    const meta = await sharp(absPath).metadata();
    return {
      width: typeof meta.width === 'number' ? meta.width : null,
      height: typeof meta.height === 'number' ? meta.height : null,
    };
  } catch {
    return { width: null, height: null };
  }
}

function collectSourceFileText(): Array<{ file: string; content: string }> {
  const targets: string[] = [
    'index.html',
    'public/manifest.webmanifest',
    'public/sw.js',
    'vercel.json',
  ];

  function walkCode(relDir: string) {
    const abs = path.join(REPO_ROOT, relDir);
    if (!fs.existsSync(abs)) return;
    for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
      const nextRel = `${relDir}/${entry.name}`;
      if (entry.isDirectory()) {
        walkCode(nextRel);
      } else if (/\.(ts|tsx|js|mjs|css|html|json)$/.test(entry.name)) {
        targets.push(nextRel);
      }
    }
  }
  walkCode('src');

  return targets
    .filter((rel) => fs.existsSync(path.join(REPO_ROOT, rel)))
    .map((rel) => ({
      file: rel,
      content: fs.readFileSync(path.join(REPO_ROOT, rel), 'utf-8'),
    }));
}

function loadExistingManifest(): Map<string, CloudinaryManifestEntry> {
  const map = new Map<string, CloudinaryManifestEntry>();
  if (!fs.existsSync(MANIFEST_JSON_PATH)) return map;
  try {
    const parsed = JSON.parse(fs.readFileSync(MANIFEST_JSON_PATH, 'utf-8')) as CloudinaryMigrationManifest;
    for (const entry of parsed.assets ?? []) {
      map.set(entry.originalLocalPath, entry);
    }
  } catch {
    // Start fresh if existing manifest cannot be parsed
  }
  return map;
}

function buildProposedCloudinaryTarget(params: {
  entityScope: 'provinces' | 'landmarks' | 'museum' | 'historical' | 'panoramas';
  entityId: string;
  filenameNoExt: string;
  landmarkCategory?: string;
  museumCategory?: string;
}): { folder: string; assetName: string; publicId: string; category: string; subCategory: string } {
  const { entityScope, entityId, filenameNoExt, landmarkCategory, museumCategory } = params;

  if (entityScope === 'provinces') {
    const folder = `${PROJECT_NAMESPACE}/geography/provinces`;
    const variant = normalizeVariantSuffix(filenameNoExt, entityId);
    const assetName = `${ASSET_PREFIX}province-${slugifyKebab(entityId)}-${variant}`;
    return {
      folder,
      assetName,
      publicId: `${folder}/${assetName}`,
      category: 'geography',
      subCategory: 'provinces',
    };
  }

  if (entityScope === 'landmarks') {
    const variant = normalizeVariantSuffix(filenameNoExt, entityId);
    if (landmarkCategory === 'ancient-temple') {
      const folder = `${PROJECT_NAMESPACE}/heritage/temples`;
      const assetName = `${ASSET_PREFIX}temple-${slugifyKebab(entityId)}-${variant}`;
      return {
        folder,
        assetName,
        publicId: `${folder}/${assetName}`,
        category: 'heritage',
        subCategory: 'temples',
      };
    }
    if (landmarkCategory && NATURE_LANDMARK_CATEGORIES.has(landmarkCategory)) {
      const folder = `${PROJECT_NAMESPACE}/geography/landscapes`;
      const assetName = `${ASSET_PREFIX}landscape-${slugifyKebab(entityId)}-${variant}`;
      return {
        folder,
        assetName,
        publicId: `${folder}/${assetName}`,
        category: 'geography',
        subCategory: 'landscapes',
      };
    }
    const folder = `${PROJECT_NAMESPACE}/heritage/landmarks`;
    const assetName = `${ASSET_PREFIX}landmark-${slugifyKebab(entityId)}-${variant}`;
    return {
      folder,
      assetName,
      publicId: `${folder}/${assetName}`,
      category: 'heritage',
      subCategory: 'landmarks',
    };
  }

  if (entityScope === 'museum') {
    const slug = slugifyKebab(entityId);
    if (museumCategory === 'inscription') {
      const folder = `${PROJECT_NAMESPACE}/heritage/inscriptions`;
      const assetName = `${ASSET_PREFIX}inscription-${slug}`;
      return {
        folder,
        assetName,
        publicId: `${folder}/${assetName}`,
        category: 'heritage',
        subCategory: 'inscriptions',
      };
    }
    const folder = `${PROJECT_NAMESPACE}/museum/artifacts`;
    const assetName = `${ASSET_PREFIX}museum-${slug}`;
    return {
      folder,
      assetName,
      publicId: `${folder}/${assetName}`,
      category: 'museum',
      subCategory: 'artifacts',
    };
  }

  if (entityScope === 'historical') {
    const folder = `${PROJECT_NAMESPACE}/history/archive`;
    const slug = slugifyKebab(entityId);
    const assetName = `${ASSET_PREFIX}history-${slug}`;
    return {
      folder,
      assetName,
      publicId: `${folder}/${assetName}`,
      category: 'history',
      subCategory: 'archive',
    };
  }

  // panoramas
  const folder = `${PROJECT_NAMESPACE}/museum/panoramas`;
  const faceSlug = slugifyKebab(filenameNoExt);
  const panoSlug = slugifyKebab(entityId);
  const assetName = `${ASSET_PREFIX}panorama-${panoSlug}-${faceSlug}`;
  return {
    folder,
    assetName,
    publicId: `${folder}/${assetName}`,
    category: 'museum',
    subCategory: 'panoramas',
  };
}

async function runInventory() {
  const nowIso = new Date().toISOString();
  const diskFiles = walkMediaFiles(REPO_ROOT).sort();
  const codeFiles = collectSourceFileText();
  const existingManifestMap = loadExistingManifest();

  const diskPaths = new Set(diskFiles);
  const retainedAssets = [...existingManifestMap.values()].filter((entry) =>
    !diskPaths.has(entry.originalLocalPath) &&
    (entry.migrationStatus === 'uploaded' || entry.migrationStatus === 'skipped-existing') &&
    entry.cloudinaryAssetId && entry.secureUrl,
  );
  const retainedPaths = new Set(retainedAssets.flatMap((entry) =>
    entry.pairedThumbLocalPath ? [entry.originalLocalPath, entry.pairedThumbLocalPath] : [entry.originalLocalPath],
  ));
  const previousInventory = fs.existsSync(INVENTORY_JSON_PATH)
    ? JSON.parse(fs.readFileSync(INVENTORY_JSON_PATH, 'utf-8')) as AssetInventoryReport
    : undefined;

  // Build authoritative lookup maps for all known media datasets
  const photoByFullWebPath = new Map<string, (typeof PHOTO_MANIFEST.photos)[number]>();
  const photoByThumbWebPath = new Map<string, (typeof PHOTO_MANIFEST.photos)[number]>();
  for (const ph of PHOTO_MANIFEST.photos) {
    photoByFullWebPath.set(ph.src, ph);
    photoByThumbWebPath.set(ph.thumbSrc, ph);
  }

  const museumArtifactByMediaKey = new Map<string, (typeof MUSEUM_ARTIFACTS)[number]>();
  for (const art of MUSEUM_ARTIFACTS) {
    if (art.mediaKey) museumArtifactByMediaKey.set(art.mediaKey, art);
  }

  const museumByFullWebPath = new Map<string, { key: string; media: (typeof MUSEUM_MEDIA)[string] }>();
  const museumByThumbWebPath = new Map<string, { key: string; media: (typeof MUSEUM_MEDIA)[string] }>();
  for (const [key, media] of Object.entries(MUSEUM_MEDIA)) {
    museumByFullWebPath.set(media.src, { key, media });
    museumByThumbWebPath.set(media.thumbSrc, { key, media });
  }

  const histByFullWebPath = new Map<string, { key: string; media: (typeof HISTORICAL_MEDIA)[string] }>();
  const histByThumbWebPath = new Map<string, { key: string; media: (typeof HISTORICAL_MEDIA)[string] }>();
  for (const [key, media] of Object.entries(HISTORICAL_MEDIA)) {
    histByFullWebPath.set(media.src, { key, media });
    histByThumbWebPath.set(media.thumbSrc, { key, media });
  }

  const histDocsByWebPath = new Map<string, string[]>();
  for (const doc of HISTORICAL_DOCUMENTS) {
    if (doc.imageSrc) {
      const list = histDocsByWebPath.get(doc.imageSrc) ?? [];
      list.push(`src/data/heritage-expansion.ts#HISTORICAL_DOCUMENTS[${doc.id}]`);
      histDocsByWebPath.set(doc.imageSrc, list);
    }
    if (doc.thumbSrc) {
      const list = histDocsByWebPath.get(doc.thumbSrc) ?? [];
      list.push(`src/data/heritage-expansion.ts#HISTORICAL_DOCUMENTS[${doc.id}]`);
      histDocsByWebPath.set(doc.thumbSrc, list);
    }
  }

  const histCompByKey = new Map<string, string[]>();
  for (const cmp of HISTORICAL_COMPARISONS) {
    const list = histCompByKey.get(cmp.thenMediaKey) ?? [];
    list.push(`src/data/historical-comparisons.ts#HISTORICAL_COMPARISONS[${cmp.id}]`);
    histCompByKey.set(cmp.thenMediaKey, list);
  }

  const panoByWebPath = new Map<
    string,
    { pano: (typeof PANORAMA_MANIFEST.panoramas)[number]; face: string }
  >();
  for (const pano of PANORAMA_MANIFEST.panoramas) {
    if (!pano.faces) continue;
    for (const [face, facePath] of Object.entries(pano.faces)) {
      panoByWebPath.set(facePath, { pano, face });
    }
  }

  const modelByWebPath = new Map<string, (typeof MODEL_MANIFEST.models)[number]>();
  for (const model of MODEL_MANIFEST.models) {
    modelByWebPath.set(model.path, model);
  }

  // First pass: compute SHA-256 and file sizes for every media file on disk
  const shaToFirstPath = new Map(retainedAssets.map((entry) => [entry.sha256, entry.originalLocalPath]));
  const shaGroups = new Map<string, string[]>();
  const fileMeta = new Map<
    string,
    { size: number; sha256: string; width: number | null; height: number | null }
  >();

  for (const relPath of diskFiles) {
    const absPath = path.join(REPO_ROOT, relPath);
    const buf = fs.readFileSync(absPath);
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
    const ext = path.extname(relPath).toLowerCase();
    const kind = MEDIA_EXTENSIONS[ext] ?? 'other';
    const dims = kind === 'image' ? await readImageDimensions(absPath, ext) : { width: null, height: null };

    fileMeta.set(relPath, {
      size: buf.length,
      sha256,
      width: dims.width,
      height: dims.height,
    });

    if (!shaToFirstPath.has(sha256)) {
      shaToFirstPath.set(sha256, relPath);
    }
    const grp = shaGroups.get(sha256) ?? [];
    grp.push(relPath);
    shaGroups.set(sha256, grp);
  }

  const inventoryRecords = (previousInventory?.assets ?? []).filter((record) =>
    retainedPaths.has(record.originalLocalPath) && !diskPaths.has(record.originalLocalPath),
  );
  const manifestEntries: CloudinaryManifestEntry[] = [...retainedAssets];
  for (const record of inventoryRecords) {
    const retained = existingManifestMap.get(record.originalLocalPath);
    if (retained) record.migrationStatus = retained.migrationStatus;
  }
  const usedPublicIds = new Map([...existingManifestMap.values()].map((entry) => [entry.cloudinaryPublicId, entry.sha256])); // publicId -> sha256
  const canonicalPathToPublicId = new Map<string, string>();
  const licenseDiscrepancyNotes: string[] = [
    'src/data/heritage-expansion.ts#doc-stele-k449-palhal lists rightsStatus "CC BY-SA (see museum manifest)" while src/data/generated/museum-media.json & src/data/museum-artifacts.ts record "Public domain" (1926 EFEO plate).',
    'The app photo datasets contain the current display credits and license links. Historical Cloudinary records retain the attribution captured at upload time.',
    'All 236 neural MP3 narration/audiobook tracks indexed in public/audio/manifest.json are tagged distributionRightsStatus: "dev-evaluation-only-review-before-redistribution" (Edge TTS) and are strictly excluded from automatic Cloudinary uploads.',
  ];

  // Second pass: classify every media file on disk
  for (const relPath of diskFiles) {
    const ext = path.extname(relPath).toLowerCase();
    const format = ext.replace(/^\./, '');
    const filename = path.basename(relPath);
    const filenameNoExt = path.basename(relPath, ext);
    const mediaKind = MEDIA_EXTENSIONS[ext] ?? 'other';
    const publicWebPath = relPath.startsWith('public/') ? `/${relPath.slice('public/'.length)}` : null;
    const meta = fileMeta.get(relPath)!;

    const firstShaPath = shaToFirstPath.get(meta.sha256)!;
    const isExactShaDup = firstShaPath !== relPath;

    // Case 1: Canonical Atlas Photo (provinces & landmarks)
    const photoFull = publicWebPath ? photoByFullWebPath.get(publicWebPath) : undefined;
    if (photoFull) {
      const landmark = photoFull.scope === 'landmarks' ? LANDMARKS_BY_ID[photoFull.entityId] : undefined;
      const proposed = buildProposedCloudinaryTarget({
        entityScope: photoFull.scope,
        entityId: photoFull.entityId,
        filenameNoExt,
        landmarkCategory: landmark?.category,
      });

      let finalAssetName = proposed.assetName;
      let finalPublicId = proposed.publicId;
      if (usedPublicIds.has(finalPublicId) && usedPublicIds.get(finalPublicId) !== meta.sha256) {
        finalAssetName = `${proposed.assetName}-${meta.sha256.slice(0, 8)}`;
        finalPublicId = `${proposed.folder}/${finalAssetName}`;
      }
      assertValidKmbAssetTarget(proposed.folder, finalPublicId, finalAssetName);
      usedPublicIds.set(finalPublicId, meta.sha256);
      canonicalPathToPublicId.set(relPath, finalPublicId);

      const licenseApproved = isLicenseApprovedForMigration(photoFull.license);
      const refs = [
        'src/data/generated/photo-manifest.json',
        'public/images/manifest.json',
        'src/data/media.ts',
        photoFull.scope === 'provinces'
          ? 'src/features/provinces/ProvinceDetailPanel.tsx (+ NationalOverviewPanel, MapBookReader, StoryMapsPanel, DigitalLibraryPage, AudioEncyclopediaPage, VirtualJourneyPanel)'
          : 'src/features/landmarks/LandmarkDetailPanel.tsx (+ PhotoGallery, NationalOverviewPanel, ProvinceDetailPanel, CambodiaMap, DiscoverPanel, GuidedToursPanel, StoryMapsPanel, CambodiaQuizPanel, ArchitectureExplorer, MapBookReader, DigitalLibraryPage, AudioEncyclopediaPage, GlobalSearch)',
      ];

      const pairedThumbLocalPath = `public${photoFull.thumbSrc}`;
      const pairedThumbSizeBytes = fileMeta.get(pairedThumbLocalPath)?.size ?? 0;

      const existing = existingManifestMap.get(relPath);
      const destination: StorageDestination = !licenseApproved ? 'exclude-license' : 'cloudinary';
      const migrationStatus = isExactShaDup
        ? 'skipped-duplicate'
        : !licenseApproved
          ? 'excluded-license'
          : (existing?.migrationStatus ?? 'planned');

      const attributionHasUrl = /https?:\/\//.test(photoFull.photographer);
      inventoryRecords.push({
        id: photoFull.id,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: meta.width,
        height: meta.height,
        durationSec: null,
        category: proposed.category,
        subCategory: proposed.subCategory,
        sha256: meta.sha256,
        referencedBy: refs,
        usageStatus: 'referenced',
        duplicateStatus: isExactShaDup ? 'duplicate-of-canonical' : 'unique',
        duplicateOfPath: isExactShaDup ? firstShaPath : null,
        sourceOrganization: photoFull.sourceOrganization,
        attribution: photoFull.photographer,
        sourceUrl: photoFull.sourceUrl,
        license: photoFull.license,
        licenseUrl: photoFull.licenseUrl || null,
        licenseApproved,
        licenseNotes: attributionHasUrl
          ? 'Attribution string contains raw URL from Wikimedia extmetadata.'
          : null,
        proposedCloudinaryFolder: proposed.folder,
        proposedCloudinaryAssetName: finalAssetName,
        proposedCloudinaryPublicId: finalPublicId,
        recommendedDestination: destination,
        destinationReason: licenseApproved
          ? 'Canonical content photograph eligible for Cloudinary CDN with dynamic responsive transformations.'
          : 'Excluded: license did not pass open redistribution check.',
        migrationStatus,
      });

      manifestEntries.push({
        assetId: photoFull.id,
        originalLocalPath: relPath,
        publicWebPath: photoFull.src,
        pairedThumbWebPath: photoFull.thumbSrc,
        pairedThumbLocalPath,
        pairedThumbSizeBytes,
        originalFilename: filename,
        cloudinaryAssetId: existing?.cloudinaryAssetId ?? null,
        cloudinaryPublicId: finalPublicId,
        cloudinaryAssetName: finalAssetName,
        cloudinaryAssetFolder: proposed.folder,
        resourceType: 'image',
        version: existing?.version ?? null,
        secureUrl: existing?.secureUrl ?? null,
        format,
        width: meta.width,
        height: meta.height,
        fileSizeBytes: meta.size,
        sha256: meta.sha256,
        category: proposed.category,
        subCategory: proposed.subCategory,
        entityScope: photoFull.scope,
        entityId: photoFull.entityId,
        sourceOrganization: photoFull.sourceOrganization,
        attribution: photoFull.photographer,
        sourceUrl: photoFull.sourceUrl,
        photographerUrl: photoFull.photographerUrl,
        capturedDate: photoFull.capturedDate,
        publishedDate: photoFull.publishedDate,
        originalSha256: photoFull.originalSha256,
        license: photoFull.license,
        licenseUrl: photoFull.licenseUrl || null,
        licenseApproved,
        migrationStatus,
        verificationStatus: existing?.verificationStatus ?? 'pending',
        uploadedAt: existing?.uploadedAt ?? null,
        verifiedAt: existing?.verifiedAt ?? null,
        lastError: existing?.lastError ?? null,
      });
      continue;
    }

    // Case 2: Atlas Thumbnail Derivative (-thumb.webp)
    const photoThumb = publicWebPath ? photoByThumbWebPath.get(publicWebPath) : undefined;
    if (photoThumb) {
      const parentLocalPath = `public${photoThumb.src}`;
      inventoryRecords.push({
        id: `${photoThumb.id}-thumb`,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: meta.width,
        height: meta.height,
        durationSec: null,
        category: 'derivative-thumbnail',
        subCategory: photoThumb.scope,
        sha256: meta.sha256,
        referencedBy: ['src/data/generated/photo-manifest.json (thumbSrc)'],
        usageStatus: 'referenced',
        duplicateStatus: 'thumbnail-derivative',
        duplicateOfPath: parentLocalPath,
        sourceOrganization: photoThumb.sourceOrganization,
        attribution: photoThumb.photographer,
        sourceUrl: photoThumb.sourceUrl,
        license: photoThumb.license,
        licenseUrl: photoThumb.licenseUrl || null,
        licenseApproved: isLicenseApprovedForMigration(photoThumb.license),
        licenseNotes: 'Pre-generated 640px Sharp derivative; superseded by Cloudinary width transformation.',
        proposedCloudinaryFolder: null,
        proposedCloudinaryAssetName: null,
        proposedCloudinaryPublicId: null,
        recommendedDestination: 'derivative-skip',
        destinationReason:
          'Do not upload separate thumbnail copy — Cloudinary delivers responsive widths via URL transformations from canonical asset.',
        migrationStatus: 'excluded-derivative',
      });
      continue;
    }

    // Case 3: Canonical Museum Exhibition Plate (including Palhal Stele inscription)
    const museumFull = publicWebPath ? museumByFullWebPath.get(publicWebPath) : undefined;
    if (museumFull) {
      const artifact = museumArtifactByMediaKey.get(museumFull.key);
      const proposed = buildProposedCloudinaryTarget({
        entityScope: 'museum',
        entityId: museumFull.key,
        filenameNoExt,
        museumCategory: artifact?.category,
      });

      let finalAssetName = proposed.assetName;
      let finalPublicId = proposed.publicId;
      if (usedPublicIds.has(finalPublicId) && usedPublicIds.get(finalPublicId) !== meta.sha256) {
        finalAssetName = `${proposed.assetName}-${meta.sha256.slice(0, 8)}`;
        finalPublicId = `${proposed.folder}/${finalAssetName}`;
      }
      assertValidKmbAssetTarget(proposed.folder, finalPublicId, finalAssetName);
      usedPublicIds.set(finalPublicId, meta.sha256);
      canonicalPathToPublicId.set(relPath, finalPublicId);

      const licenseApproved = isLicenseApprovedForMigration(museumFull.media.license);
      const refs = [
        'src/data/generated/museum-media.json',
        `src/data/museum-artifacts.ts#${museumFull.key}`,
        'src/features/museum/DigitalMuseumPage.tsx',
        ...(histDocsByWebPath.get(museumFull.media.src) ?? []),
      ];

      const pairedThumbLocalPath = `public${museumFull.media.thumbSrc}`;
      const pairedThumbSizeBytes = fileMeta.get(pairedThumbLocalPath)?.size ?? 0;
      const existing = existingManifestMap.get(relPath);
      const destination: StorageDestination = !licenseApproved ? 'exclude-license' : 'cloudinary';
      const migrationStatus = isExactShaDup
        ? 'skipped-duplicate'
        : !licenseApproved
          ? 'excluded-license'
          : (existing?.migrationStatus ?? 'planned');

      const attributionHasUrl = /https?:\/\//.test(museumFull.media.photographer);
      inventoryRecords.push({
        id: `museum-${museumFull.key}`,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: meta.width,
        height: meta.height,
        durationSec: null,
        category: proposed.category,
        subCategory: proposed.subCategory,
        sha256: meta.sha256,
        referencedBy: refs,
        usageStatus: 'referenced',
        duplicateStatus: isExactShaDup ? 'duplicate-of-canonical' : 'unique',
        duplicateOfPath: isExactShaDup ? firstShaPath : null,
        sourceOrganization: artifact?.holdingInstitution.en ?? 'Wikimedia Commons',
        attribution: museumFull.media.photographer,
        sourceUrl: museumFull.media.sourceUrl,
        license: museumFull.media.license,
        licenseUrl: null,
        licenseApproved,
        licenseNotes: attributionHasUrl
          ? 'Attribution string contains institution URL from Wikimedia extmetadata.'
          : museumFull.key === 'palhal-old-khmer-stele-k449'
            ? 'Public domain in museum-media.json; heritage-expansion.ts text note says CC BY-SA.'
            : null,
        proposedCloudinaryFolder: proposed.folder,
        proposedCloudinaryAssetName: finalAssetName,
        proposedCloudinaryPublicId: finalPublicId,
        recommendedDestination: destination,
        destinationReason:
          'Canonical museum artifact / epigraphic plate eligible for Cloudinary CDN (preserve uncropped original aspect ratio).',
        migrationStatus,
      });

      manifestEntries.push({
        assetId: `museum-${museumFull.key}`,
        originalLocalPath: relPath,
        publicWebPath: museumFull.media.src,
        pairedThumbWebPath: museumFull.media.thumbSrc,
        pairedThumbLocalPath,
        pairedThumbSizeBytes,
        originalFilename: filename,
        cloudinaryAssetId: existing?.cloudinaryAssetId ?? null,
        cloudinaryPublicId: finalPublicId,
        cloudinaryAssetName: finalAssetName,
        cloudinaryAssetFolder: proposed.folder,
        resourceType: 'image',
        version: existing?.version ?? null,
        secureUrl: existing?.secureUrl ?? null,
        format,
        width: meta.width,
        height: meta.height,
        fileSizeBytes: meta.size,
        sha256: meta.sha256,
        category: proposed.category,
        subCategory: proposed.subCategory,
        entityScope: 'museum',
        entityId: museumFull.key,
        sourceOrganization: artifact?.holdingInstitution.en ?? 'Wikimedia Commons',
        attribution: museumFull.media.photographer,
        sourceUrl: museumFull.media.sourceUrl,
        license: museumFull.media.license,
        licenseUrl: null,
        licenseApproved,
        migrationStatus,
        verificationStatus: existing?.verificationStatus ?? 'pending',
        uploadedAt: existing?.uploadedAt ?? null,
        verifiedAt: existing?.verifiedAt ?? null,
        lastError: existing?.lastError ?? null,
      });
      continue;
    }

    // Case 4: Museum Thumbnail Derivative
    const museumThumb = publicWebPath ? museumByThumbWebPath.get(publicWebPath) : undefined;
    if (museumThumb) {
      inventoryRecords.push({
        id: `museum-${museumThumb.key}-thumb`,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: meta.width,
        height: meta.height,
        durationSec: null,
        category: 'derivative-thumbnail',
        subCategory: 'museum',
        sha256: meta.sha256,
        referencedBy: [
          'src/data/generated/museum-media.json (thumbSrc)',
          ...(histDocsByWebPath.get(museumThumb.media.thumbSrc) ?? []),
        ],
        usageStatus: 'referenced',
        duplicateStatus: 'thumbnail-derivative',
        duplicateOfPath: `public${museumThumb.media.src}`,
        sourceOrganization: 'Wikimedia Commons / Museum Open Access',
        attribution: museumThumb.media.photographer,
        sourceUrl: museumThumb.media.sourceUrl,
        license: museumThumb.media.license,
        licenseUrl: null,
        licenseApproved: isLicenseApprovedForMigration(museumThumb.media.license),
        licenseNotes: 'Pre-generated thumbnail derivative; superseded by Cloudinary dynamic transformation.',
        proposedCloudinaryFolder: null,
        proposedCloudinaryAssetName: null,
        proposedCloudinaryPublicId: null,
        recommendedDestination: 'derivative-skip',
        destinationReason:
          'Do not upload separate thumbnail copy — use Cloudinary delivery transformation from canonical museum asset.',
        migrationStatus: 'excluded-derivative',
      });
      continue;
    }

    // Case 5: Canonical Historical Archival Print
    const histFull = publicWebPath ? histByFullWebPath.get(publicWebPath) : undefined;
    if (histFull) {
      const proposed = buildProposedCloudinaryTarget({
        entityScope: 'historical',
        entityId: histFull.key,
        filenameNoExt,
      });

      let finalAssetName = proposed.assetName;
      let finalPublicId = proposed.publicId;
      if (usedPublicIds.has(finalPublicId) && usedPublicIds.get(finalPublicId) !== meta.sha256) {
        finalAssetName = `${proposed.assetName}-${meta.sha256.slice(0, 8)}`;
        finalPublicId = `${proposed.folder}/${finalAssetName}`;
      }
      assertValidKmbAssetTarget(proposed.folder, finalPublicId, finalAssetName);
      usedPublicIds.set(finalPublicId, meta.sha256);
      canonicalPathToPublicId.set(relPath, finalPublicId);

      const licenseApproved = isLicenseApprovedForMigration(histFull.media.license);
      const refs = [
        'src/data/generated/historical-media.json',
        ...(histCompByKey.get(histFull.key) ?? []),
        ...(histDocsByWebPath.get(histFull.media.src) ?? []),
        'src/features/history/ThenAndNowSlider.tsx',
        'src/features/history/HistoryHeritagePanel.tsx',
      ];
      const pairedThumbLocalPath = `public${histFull.media.thumbSrc}`;
      const pairedThumbSizeBytes = fileMeta.get(pairedThumbLocalPath)?.size ?? 0;
      const existing = existingManifestMap.get(relPath);
      const destination: StorageDestination = !licenseApproved ? 'exclude-license' : 'cloudinary';
      const migrationStatus = isExactShaDup
        ? 'skipped-duplicate'
        : !licenseApproved
          ? 'excluded-license'
          : (existing?.migrationStatus ?? 'planned');

      const attributionHasUrl = /https?:\/\//.test(histFull.media.photographer);
      inventoryRecords.push({
        id: `historical-${histFull.key}`,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: meta.width,
        height: meta.height,
        durationSec: null,
        category: proposed.category,
        subCategory: proposed.subCategory,
        sha256: meta.sha256,
        referencedBy: refs,
        usageStatus: 'referenced',
        duplicateStatus: isExactShaDup ? 'duplicate-of-canonical' : 'unique',
        duplicateOfPath: isExactShaDup ? firstShaPath : null,
        sourceOrganization: 'Wikimedia Commons / Historical Archives',
        attribution: histFull.media.photographer,
        sourceUrl: histFull.media.sourceUrl,
        license: histFull.media.license,
        licenseUrl: null,
        licenseApproved,
        licenseNotes: attributionHasUrl
          ? 'Attribution string contains raw Wellcome URL; license is CC BY 4.0 in historical-media.json.'
          : null,
        proposedCloudinaryFolder: proposed.folder,
        proposedCloudinaryAssetName: finalAssetName,
        proposedCloudinaryPublicId: finalPublicId,
        recommendedDestination: destination,
        destinationReason:
          'Canonical historical archival photograph (1866–1900) eligible for Cloudinary CDN (preserve uncropped original aspect ratio).',
        migrationStatus,
      });

      manifestEntries.push({
        assetId: `historical-${histFull.key}`,
        originalLocalPath: relPath,
        publicWebPath: histFull.media.src,
        pairedThumbWebPath: histFull.media.thumbSrc,
        pairedThumbLocalPath,
        pairedThumbSizeBytes,
        originalFilename: filename,
        cloudinaryAssetId: existing?.cloudinaryAssetId ?? null,
        cloudinaryPublicId: finalPublicId,
        cloudinaryAssetName: finalAssetName,
        cloudinaryAssetFolder: proposed.folder,
        resourceType: 'image',
        version: existing?.version ?? null,
        secureUrl: existing?.secureUrl ?? null,
        format,
        width: meta.width,
        height: meta.height,
        fileSizeBytes: meta.size,
        sha256: meta.sha256,
        category: proposed.category,
        subCategory: proposed.subCategory,
        entityScope: 'historical',
        entityId: histFull.key,
        sourceOrganization: 'Wikimedia Commons / Historical Archives',
        attribution: histFull.media.photographer,
        sourceUrl: histFull.media.sourceUrl,
        license: histFull.media.license,
        licenseUrl: null,
        licenseApproved,
        migrationStatus,
        verificationStatus: existing?.verificationStatus ?? 'pending',
        uploadedAt: existing?.uploadedAt ?? null,
        verifiedAt: existing?.verifiedAt ?? null,
        lastError: existing?.lastError ?? null,
      });
      continue;
    }

    // Case 6: Historical Thumbnail Derivative
    const histThumb = publicWebPath ? histByThumbWebPath.get(publicWebPath) : undefined;
    if (histThumb) {
      inventoryRecords.push({
        id: `historical-${histThumb.key}-thumb`,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: meta.width,
        height: meta.height,
        durationSec: null,
        category: 'derivative-thumbnail',
        subCategory: 'historical',
        sha256: meta.sha256,
        referencedBy: [
          'src/data/generated/historical-media.json (thumbSrc)',
          ...(histDocsByWebPath.get(histThumb.media.thumbSrc) ?? []),
        ],
        usageStatus: 'referenced',
        duplicateStatus: 'thumbnail-derivative',
        duplicateOfPath: `public${histThumb.media.src}`,
        sourceOrganization: 'Wikimedia Commons / Historical Archives',
        attribution: histThumb.media.photographer,
        sourceUrl: histThumb.media.sourceUrl,
        license: histThumb.media.license,
        licenseUrl: null,
        licenseApproved: isLicenseApprovedForMigration(histThumb.media.license),
        licenseNotes: 'Pre-generated thumbnail derivative; superseded by Cloudinary dynamic transformation.',
        proposedCloudinaryFolder: null,
        proposedCloudinaryAssetName: null,
        proposedCloudinaryPublicId: null,
        recommendedDestination: 'derivative-skip',
        destinationReason:
          'Do not upload separate thumbnail copy — use Cloudinary delivery transformation from canonical historical asset.',
        migrationStatus: 'excluded-derivative',
      });
      continue;
    }

    // Case 7: 360° Cubemap Panorama Face
    const panoEntry = publicWebPath ? panoByWebPath.get(publicWebPath) : undefined;
    if (panoEntry) {
      const panoDirSlug = path.basename(path.dirname(relPath));
      const proposed = buildProposedCloudinaryTarget({
        entityScope: 'panoramas',
        entityId: panoDirSlug,
        filenameNoExt: panoEntry.face,
      });

      let finalAssetName = proposed.assetName;
      let finalPublicId = proposed.publicId;
      if (usedPublicIds.has(finalPublicId) && usedPublicIds.get(finalPublicId) !== meta.sha256) {
        finalAssetName = `${proposed.assetName}-${meta.sha256.slice(0, 8)}`;
        finalPublicId = `${proposed.folder}/${finalAssetName}`;
      }
      assertValidKmbAssetTarget(proposed.folder, finalPublicId, finalAssetName);
      usedPublicIds.set(finalPublicId, meta.sha256);
      canonicalPathToPublicId.set(relPath, finalPublicId);

      const licenseApproved = isLicenseApprovedForMigration(panoEntry.pano.license);
      const existing = existingManifestMap.get(relPath);
      const destination: StorageDestination = !licenseApproved ? 'exclude-license' : 'cloudinary';
      const migrationStatus = isExactShaDup
        ? 'skipped-duplicate'
        : !licenseApproved
          ? 'excluded-license'
          : (existing?.migrationStatus ?? 'planned');

      inventoryRecords.push({
        id: `panorama-${panoDirSlug}-${panoEntry.face}`,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: meta.width,
        height: meta.height,
        durationSec: null,
        category: proposed.category,
        subCategory: proposed.subCategory,
        sha256: meta.sha256,
        referencedBy: [
          'src/data/generated/panorama-manifest.json',
          'public/images/panoramas/manifest.json',
          'src/features/panorama/PanoramaViewer.tsx',
        ],
        usageStatus: 'referenced',
        duplicateStatus: isExactShaDup ? 'duplicate-of-canonical' : 'unique',
        duplicateOfPath: isExactShaDup ? firstShaPath : null,
        sourceOrganization: 'Wikimedia Commons',
        attribution: panoEntry.pano.photographer,
        sourceUrl: panoEntry.pano.sourceUrl,
        license: panoEntry.pano.license,
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        licenseApproved,
        licenseNotes: 'Cubemap face (1024x1024); must be delivered uncropped with CORS enabled for Three.js CubeTextureLoader.',
        proposedCloudinaryFolder: proposed.folder,
        proposedCloudinaryAssetName: finalAssetName,
        proposedCloudinaryPublicId: finalPublicId,
        recommendedDestination: destination,
        destinationReason:
          '360° panoramic cubemap face eligible for Cloudinary CDN (preserve exact 1024x1024 dimensions without cropping; Three.js supports CORS Cloudinary delivery).',
        migrationStatus,
      });

      manifestEntries.push({
        assetId: `panorama-${panoDirSlug}-${panoEntry.face}`,
        originalLocalPath: relPath,
        publicWebPath: publicWebPath!,
        pairedThumbWebPath: null,
        pairedThumbLocalPath: null,
        pairedThumbSizeBytes: 0,
        originalFilename: filename,
        cloudinaryAssetId: existing?.cloudinaryAssetId ?? null,
        cloudinaryPublicId: finalPublicId,
        cloudinaryAssetName: finalAssetName,
        cloudinaryAssetFolder: proposed.folder,
        resourceType: 'image',
        version: existing?.version ?? null,
        secureUrl: existing?.secureUrl ?? null,
        format,
        width: meta.width,
        height: meta.height,
        fileSizeBytes: meta.size,
        sha256: meta.sha256,
        category: proposed.category,
        subCategory: proposed.subCategory,
        entityScope: 'panoramas',
        entityId: panoEntry.pano.id,
        sourceOrganization: 'Wikimedia Commons',
        attribution: panoEntry.pano.photographer,
        sourceUrl: panoEntry.pano.sourceUrl,
        license: panoEntry.pano.license,
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        licenseApproved,
        migrationStatus,
        verificationStatus: existing?.verificationStatus ?? 'pending',
        uploadedAt: existing?.uploadedAt ?? null,
        verifiedAt: existing?.verifiedAt ?? null,
        lastError: existing?.lastError ?? null,
      });
      continue;
    }

    // Case 8: Brand Assets (public/brand/*)
    if (relPath.startsWith('public/brand/')) {
      const refs = codeFiles
        .filter((cf) => cf.content.includes(filename))
        .map((cf) => cf.file);
      inventoryRecords.push({
        id: `brand-${slugifyKebab(filenameNoExt)}`,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: meta.width,
        height: meta.height,
        durationSec: null,
        category: 'branding',
        subCategory: format === 'svg' ? 'vector-brand' : 'app-icon-and-og',
        sha256: meta.sha256,
        referencedBy: refs,
        usageStatus: refs.length > 0 ? 'referenced' : 'unreferenced',
        duplicateStatus: 'unique',
        duplicateOfPath: null,
        sourceOrganization: 'Khmer Map Book (generated via scripts/generate-brand/generate-brand.mjs)',
        attribution: 'Khmer Map Book Project (Cambodia outline derived from geoBoundaries ADM0 ODbL 1.0)',
        sourceUrl: null,
        license: 'Project Original (ODbL 1.0 derived silhouette)',
        licenseUrl: null,
        licenseApproved: true,
        licenseNotes:
          refs.length === 0
            ? 'Documented brand kit export in docs/BRAND_IDENTITY.md; UI logo renders inline SVG via src/components/BrandLogo.tsx.'
            : 'Critical PWA / favicon / Open Graph metadata asset.',
        proposedCloudinaryFolder: null,
        proposedCloudinaryAssetName: null,
        proposedCloudinaryPublicId: null,
        recommendedDestination: 'local',
        destinationReason:
          'Application logos, favicons, PWA icons, and small critical brand assets must remain local (105.6 KiB total; precached by sw.js and required for instant shell/OG tags).',
        migrationStatus: 'excluded-local',
      });
      continue;
    }

    // Case 9: 3D Models (public/models/* and scripts/collect-data/raw/*.stl)
    if (mediaKind === 'model-3d') {
      const modelEntry = publicWebPath ? modelByWebPath.get(publicWebPath) : undefined;
      const isRawSource = relPath.startsWith('scripts/collect-data/raw/');
      inventoryRecords.push({
        id: modelEntry ? `model-${modelEntry.id}` : `raw-3d-${slugifyKebab(filenameNoExt)}`,
        originalLocalPath: relPath,
        originalFilename: filename,
        publicWebPath,
        mediaKind,
        format,
        fileSizeBytes: meta.size,
        width: null,
        height: null,
        durationSec: null,
        category: '3d-models',
        subCategory: isRawSource ? 'raw-pipeline-source' : 'runtime-glb',
        sha256: meta.sha256,
        referencedBy: modelEntry
          ? [
              'public/models/manifest.json',
              'src/data/media.ts',
              'src/data/museum-artifacts.ts',
              'src/features/model-viewer/HeritageModelViewer.tsx',
            ]
          : ['scripts/optimize-models/fetch-khmer-3d.py (offline build source only)'],
        usageStatus: modelEntry ? 'referenced' : 'unreferenced',
        duplicateStatus: 'unique',
        duplicateOfPath: null,
        sourceOrganization: modelEntry?.sourceOrganization ?? 'Minneapolis Institute of Art (via Wikimedia Commons)',
        attribution: modelEntry?.sourceOrganization ?? 'Minneapolis Institute of Art (Accession #1780)',
        sourceUrl:
          modelEntry?.sourceUrl ??
          'https://commons.wikimedia.org/wiki/File:Terminal_in_the_Form_of_Garuda,_12th-13th_C_CE_-_3D_model_by_Minneapolis_Institute_of_Art_-_Sketchfab.stl',
        license: modelEntry?.license ?? 'CC0 1.0 Universal (Public Domain)',
        licenseUrl: modelEntry?.licenseUrl ?? 'https://creativecommons.org/publicdomain/zero/1.0/',
        licenseApproved: true,
        licenseNotes: isRawSource
          ? 'Raw STL source file (3.05 MiB) used only to build khmer-garuda-finial-12c.glb; not copied into dist/.'
          : 'Binary glTF 2.0 (.glb, 1.47 MiB); requires separate evaluation before any Cloudinary raw upload.',
        proposedCloudinaryFolder: null,
        proposedCloudinaryAssetName: null,
        proposedCloudinaryPublicId: null,
        recommendedDestination: 'separate-evaluation',
        destinationReason: isRawSource
          ? 'Offline source pipeline artifact (not deployed to dist/); keep outside Cloudinary (consider git-ignoring or external archival separately).'
          : '3D .glb asset requires separate evaluation (1.47 MiB, lazy-loaded only on 3D tab; keeping local avoids Cloudinary raw resource limitations and bandwidth credits).',
        migrationStatus: 'excluded-evaluation',
      });
      continue;
    }

    // Fallback for any future uncategorized media file
    const refs = codeFiles
      .filter((cf) => cf.content.includes(filename) || (publicWebPath && cf.content.includes(publicWebPath)))
      .map((cf) => cf.file);

    inventoryRecords.push({
      id: `other-${slugifyKebab(relPath)}`,
      originalLocalPath: relPath,
      originalFilename: filename,
      publicWebPath,
      mediaKind,
      format,
      fileSizeBytes: meta.size,
      width: meta.width,
      height: meta.height,
      durationSec: null,
      category: 'uncategorized',
      subCategory: format,
      sha256: meta.sha256,
      referencedBy: refs,
      usageStatus: refs.length > 0 ? 'referenced' : 'unreferenced',
      duplicateStatus: isExactShaDup ? 'duplicate-of-canonical' : 'unique',
      duplicateOfPath: isExactShaDup ? firstShaPath : null,
      sourceOrganization: null,
      attribution: null,
      sourceUrl: null,
      license: null,
      licenseUrl: null,
      licenseApproved: false,
      licenseNotes: 'Unrecognized media file without verified manifest licensing metadata.',
      proposedCloudinaryFolder: null,
      proposedCloudinaryAssetName: null,
      proposedCloudinaryPublicId: null,
      recommendedDestination: 'separate-evaluation',
      destinationReason: 'Requires manual categorization and license verification before upload.',
      migrationStatus: 'excluded-evaluation',
    });
  }

  // Inspect public/audio/manifest.json (gitignored MP3s)
  const audioManifestPath = path.join(REPO_ROOT, 'public/audio/manifest.json');
  let audioManifestTotal = 0;
  let audioManifestBytes = 0;
  let audioManifestDurationSec = 0;
  const audioRightsStatuses: Record<string, number> = {};
  if (fs.existsSync(audioManifestPath)) {
    const audioParsed = JSON.parse(fs.readFileSync(audioManifestPath, 'utf-8')) as {
      assets?: Array<{
        fileSizeBytes?: number;
        durationSec?: number;
        distributionRightsStatus?: string;
      }>;
    };
    for (const a of audioParsed.assets ?? []) {
      audioManifestTotal++;
      audioManifestBytes += a.fileSizeBytes ?? 0;
      audioManifestDurationSec += a.durationSec ?? 0;
      const r = a.distributionRightsStatus ?? 'unspecified';
      audioRightsStatuses[r] = (audioRightsStatuses[r] ?? 0) + 1;
    }
  }

  // Compute summary metrics
  const onDiskInventory = inventoryRecords.filter((record) => diskPaths.has(record.originalLocalPath));
  const imageRecords = onDiskInventory.filter((r) => r.mediaKind === 'image');
  const thumbDerivativeImages = inventoryRecords.filter((r) => r.recommendedDestination === 'derivative-skip');
  const brandImages = imageRecords.filter((r) => r.category === 'branding');
  const audioOnDisk = inventoryRecords.filter((r) => r.mediaKind === 'audio');
  const videoOnDisk = inventoryRecords.filter((r) => r.mediaKind === 'video');
  const modelsOnDisk = inventoryRecords.filter((r) => r.mediaKind === 'model-3d');
  const runtimeModels = modelsOnDisk.filter((r) => r.subCategory === 'runtime-glb');
  const rawModels = modelsOnDisk.filter((r) => r.subCategory === 'raw-pipeline-source');
  const pdfOnDisk = inventoryRecords.filter((r) => r.mediaKind === 'document');

  const sumBytes = (arr: { fileSizeBytes: number }[]) => arr.reduce((s, r) => s + r.fileSizeBytes, 0);

  const byCategory: Record<string, { files: number; bytes: number }> = {};
  const byDestination: Record<string, { files: number; bytes: number }> = {};
  const byLicense: Record<string, number> = {};
  let unapprovedCount = 0;
  let attributionReviewCount = 0;

  for (const r of inventoryRecords) {
    const catKey = `${r.category}/${r.subCategory}`;
    byCategory[catKey] = byCategory[catKey] ?? { files: 0, bytes: 0 };
    byCategory[catKey].files++;
    byCategory[catKey].bytes += r.fileSizeBytes;

    byDestination[r.recommendedDestination] = byDestination[r.recommendedDestination] ?? {
      files: 0,
      bytes: 0,
    };
    byDestination[r.recommendedDestination].files++;
    byDestination[r.recommendedDestination].bytes += r.fileSizeBytes;

    if (r.recommendedDestination === 'cloudinary') {
      const licKey = r.license ?? 'Unknown';
      byLicense[licKey] = (byLicense[licKey] ?? 0) + 1;
      if (!r.licenseApproved) unapprovedCount++;
      if (r.licenseNotes) attributionReviewCount++;
    }
  }

  const exactDupGroups = [...shaGroups.values()].filter((g) => g.length > 1);
  const exactDupExtraFiles = exactDupGroups.reduce((s, g) => s + (g.length - 1), 0);
  const exactDupExtraBytes = exactDupGroups.reduce(
    (s, g) => s + (g.length - 1) * (fileMeta.get(g[0])?.size ?? 0),
    0,
  );

  const potentiallyUnused = onDiskInventory.filter((r) => r.usageStatus === 'unreferenced');

  const migratedCanonicalBytes = sumBytes(manifestEntries);
  const eliminatedThumbBytes = sumBytes(thumbDerivativeImages);
  const totalStageEReductionBytes = migratedCanonicalBytes + eliminatedThumbBytes;

  // Build manifest summary
  const byFolder: Record<string, { count: number; bytes: number }> = {};
  const statusCounts: Record<string, number> = {};
  const verificationCounts: Record<string, number> = {};
  for (const m of manifestEntries) {
    byFolder[m.cloudinaryAssetFolder] = byFolder[m.cloudinaryAssetFolder] ?? { count: 0, bytes: 0 };
    byFolder[m.cloudinaryAssetFolder].count++;
    byFolder[m.cloudinaryAssetFolder].bytes += m.fileSizeBytes;
    statusCounts[m.migrationStatus] = (statusCounts[m.migrationStatus] ?? 0) + 1;
    verificationCounts[m.verificationStatus] = (verificationCounts[m.verificationStatus] ?? 0) + 1;
  }

  const manifest: CloudinaryMigrationManifest = {
    schemaVersion: 1,
    project: 'khmer-map-book',
    cloudName: REQUIRED_CLOUD_NAME,
    projectNamespace: PROJECT_NAMESPACE,
    reservedPortfolioNamespace: RESERVED_PORTFOLIO_NAMESPACE,
    assetPrefix: ASSET_PREFIX,
    folderMode: 'dynamic',
    generatedAt: nowIso,
    updatedAt: nowIso,
    summary: {
      totalCanonicalAssets: manifestEntries.length,
      totalCanonicalBytes: migratedCanonicalBytes,
      totalPairedThumbnailFiles: thumbDerivativeImages.length,
      totalPairedThumbnailBytes: eliminatedThumbBytes,
      totalReclaimableLocalFiles: manifestEntries.length + thumbDerivativeImages.length,
      totalReclaimableLocalBytes: totalStageEReductionBytes,
      byFolder: Object.fromEntries(Object.entries(byFolder).sort(([a], [b]) => a.localeCompare(b))),
      statusCounts,
      verificationCounts,
    },
    assets: manifestEntries,
  };

  const inventoryReport: AssetInventoryReport = {
    schemaVersion: 1,
    generatedAt: nowIso,
    project: 'khmer-map-book',
    cloudName: REQUIRED_CLOUD_NAME,
    projectNamespace: PROJECT_NAMESPACE,
    reservedPortfolioNamespace: RESERVED_PORTFOLIO_NAMESPACE,
    summary: {
      totalDiskMediaFiles: onDiskInventory.length,
      totalDiskMediaBytes: sumBytes(onDiskInventory),
      images: {
        totalFiles: imageRecords.length,
        totalBytes: sumBytes(imageRecords),
        canonicalContentFiles: manifestEntries.length,
        canonicalContentBytes: migratedCanonicalBytes,
        thumbnailDerivativeFiles: thumbDerivativeImages.length,
        thumbnailDerivativeBytes: eliminatedThumbBytes,
        brandFiles: brandImages.length,
        brandBytes: sumBytes(brandImages),
      },
      audio: {
        onDiskFiles: audioOnDisk.length,
        onDiskBytes: sumBytes(audioOnDisk),
        manifestIndexedFiles: audioManifestTotal,
        manifestIndexedBytes: audioManifestBytes,
        manifestTotalDurationSec: Number(audioManifestDurationSec.toFixed(2)),
      },
      video: {
        totalFiles: videoOnDisk.length,
        totalBytes: sumBytes(videoOnDisk),
      },
      models3d: {
        totalFiles: modelsOnDisk.length,
        totalBytes: sumBytes(modelsOnDisk),
        runtimeFiles: runtimeModels.length,
        runtimeBytes: sumBytes(runtimeModels),
        rawSourceFiles: rawModels.length,
        rawSourceBytes: sumBytes(rawModels),
      },
      documentsPdf: {
        totalFiles: pdfOnDisk.length,
        totalBytes: sumBytes(pdfOnDisk),
      },
      byCategory: Object.fromEntries(Object.entries(byCategory).sort(([a], [b]) => a.localeCompare(b))),
      byDestination: Object.fromEntries(
        Object.entries(byDestination).sort(([a], [b]) => a.localeCompare(b)),
      ),
      duplicates: {
        exactShaDuplicateGroups: exactDupGroups.length,
        exactShaDuplicateFiles: exactDupExtraFiles,
        exactShaDuplicateBytes: exactDupExtraBytes,
        thumbnailDerivativeFiles: thumbDerivativeImages.length,
        thumbnailDerivativeBytes: eliminatedThumbBytes,
      },
      potentiallyUnused: {
        count: potentiallyUnused.length,
        bytes: sumBytes(potentiallyUnused),
        paths: potentiallyUnused.map((u) => u.originalLocalPath),
      },
      licensing: {
        byLicense: Object.fromEntries(
          Object.entries(byLicense).sort(([, a], [, b]) => b - a),
        ),
        unapprovedCount,
        attributionReviewCount,
        discrepancyNotes: licenseDiscrepancyNotes,
      },
      estimatedSavings: {
        migratedCanonicalFiles: manifestEntries.length,
        migratedCanonicalBytes,
        eliminatedThumbnailFiles: thumbDerivativeImages.length,
        eliminatedThumbnailBytes: eliminatedThumbBytes,
        totalLocalImageFilesRemovedInStageE: retainedPaths.size,
        totalLocalStorageReductionBytes: totalStageEReductionBytes,
        estimatedProductionBuildReductionBytes: totalStageEReductionBytes,
      },
    },
    assets: inventoryRecords,
    audioManifestSummary: {
      manifestPath: 'public/audio/manifest.json',
      totalIndexedTracks: audioManifestTotal,
      totalIndexedBytes: audioManifestBytes,
      totalDurationSec: Number(audioManifestDurationSec.toFixed(2)),
      onDiskCount: audioOnDisk.length,
      rightsStatuses: audioRightsStatuses,
      recommendation:
        'DO NOT upload to Cloudinary automatically: all 236 Edge TTS tracks carry distributionRightsStatus "dev-evaluation-only-review-before-redistribution" and total 59.74 MiB (173.86 min), which would consume video/audio processing and bandwidth credits on the Free plan. Re-evaluate only after licensing clearance or migrating to an authorized TTS provider.',
    },
  };

  atomicWriteJson(INVENTORY_JSON_PATH, inventoryReport);
  atomicWriteJson(MANIFEST_JSON_PATH, manifest);

  console.log('=== Khmer Map Book — Cloudinary Asset Inventory Complete ===');
  console.log(`Total media files on disk:       ${inventoryReport.summary.totalDiskMediaFiles} (${formatBytes(inventoryReport.summary.totalDiskMediaBytes)} / ${formatMbDecimal(inventoryReport.summary.totalDiskMediaBytes)})`);
  console.log(`  Images (all):                  ${imageRecords.length} (${formatBytes(sumBytes(imageRecords))})`);
  console.log(`    Canonical for Cloudinary:    ${manifestEntries.length} (${formatBytes(migratedCanonicalBytes)})`);
  console.log(`    Pre-gen -thumb derivatives:  ${thumbDerivativeImages.length} (${formatBytes(eliminatedThumbBytes)})`);
  console.log(`    Local brand assets (keep):   ${brandImages.length} (${formatBytes(sumBytes(brandImages))})`);
  console.log(`  3D models on disk:             ${modelsOnDisk.length} (${formatBytes(sumBytes(modelsOnDisk))}) [1 runtime .glb + 1 raw .stl]`);
  console.log(`  Audio on disk / in manifest:   ${audioOnDisk.length} on disk / ${audioManifestTotal} indexed (${formatBytes(audioManifestBytes)}, ${(audioManifestDurationSec / 60).toFixed(2)} min)`);
  console.log(`  Video / PDF on disk:           ${videoOnDisk.length} video / ${pdfOnDisk.length} PDF`);
  console.log(`Exact SHA-256 duplicate groups:  ${exactDupGroups.length}`);
  console.log(`Potentially unused on disk:      ${potentiallyUnused.length} (${formatBytes(sumBytes(potentiallyUnused))})`);
  console.log(`Stage E reclaimable images:      ${manifestEntries.length + thumbDerivativeImages.length} files (${formatBytes(totalStageEReductionBytes)} / ${formatMbDecimal(totalStageEReductionBytes)})`);
  console.log('\nCloudinary Folder Distribution (8 active folders, 0 empty folders):');
  for (const [folder, stats] of Object.entries(manifest.summary.byFolder)) {
    console.log(`  ${folder.padEnd(56)} ${String(stats.count).padStart(3)} files  ${formatBytes(stats.bytes).padStart(10)}`);
  }
  console.log(`\nWrote inventory: ${path.relative(REPO_ROOT, INVENTORY_JSON_PATH)}`);
  console.log(`Wrote manifest:  ${path.relative(REPO_ROOT, MANIFEST_JSON_PATH)}`);
}

runInventory().catch((err) => {
  console.error('Inventory failed:', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
