import fs from 'node:fs';
import path from 'node:path';
import {
  MANIFEST_JSON_PATH,
  PROJECT_NAMESPACE,
  REPO_ROOT,
  REQUIRED_CLOUD_NAME,
  RUNTIME_MAP_JSON_PATH,
  atomicWriteJson,
  formatBytes,
} from './config.ts';
import type { CloudinaryMigrationManifest } from './types.ts';

export interface CloudinaryRuntimeEntry {
  /** Public ID suffix after `${namespace}/` */
  p: string;
  /** Cloudinary delivery version */
  v: number;
  /** Original natural width in px */
  w: number;
  /** Original natural height in px */
  h: number;
  /**
   * 0 = standard content photograph
   * 1 = historical archive / museum artifact / ancient inscription (never crop)
   * 2 = 360° cubemap panorama face (never crop or resize)
   */
  k: 0 | 1 | 2;
}

export interface CloudinaryRuntimeMap {
  cloudName: typeof REQUIRED_CLOUD_NAME;
  namespace: typeof PROJECT_NAMESPACE;
  assets: Record<string, CloudinaryRuntimeEntry>;
  thumbs: Record<string, string>;
}

export function buildRuntimeMapFromManifest(): CloudinaryRuntimeMap {
  if (!fs.existsSync(MANIFEST_JSON_PATH)) {
    throw new Error(`Manifest not found at ${MANIFEST_JSON_PATH}.`);
  }

  const manifest = JSON.parse(
    fs.readFileSync(MANIFEST_JSON_PATH, 'utf-8'),
  ) as CloudinaryMigrationManifest;

  const prefix = `${PROJECT_NAMESPACE}/`;
  const assets: Record<string, CloudinaryRuntimeEntry> = {};
  const thumbs: Record<string, string> = {};

  for (const entry of manifest.assets) {
    if (
      (entry.migrationStatus !== 'uploaded' && entry.migrationStatus !== 'skipped-existing') ||
      !entry.version ||
      !entry.secureUrl
    ) {
      continue;
    }

    if (!entry.cloudinaryPublicId.startsWith(prefix)) {
      throw new Error(
        `Refusing to export asset outside "${prefix}" into runtime map: ${entry.cloudinaryPublicId}`,
      );
    }

    const kind: 0 | 1 | 2 =
      entry.entityScope === 'panoramas'
        ? 2
        : entry.entityScope === 'historical' ||
            entry.entityScope === 'museum' ||
            entry.subCategory === 'inscriptions'
          ? 1
          : 0;

    assets[entry.publicWebPath] = {
      p: entry.cloudinaryPublicId.slice(prefix.length),
      v: entry.version,
      w: entry.width ?? 1400,
      h: entry.height ?? 1050,
      k: kind,
    };

    if (entry.pairedThumbWebPath) {
      thumbs[entry.pairedThumbWebPath] = entry.publicWebPath;
    }
  }

  const runtimeMap: CloudinaryRuntimeMap = {
    cloudName: REQUIRED_CLOUD_NAME,
    namespace: PROJECT_NAMESPACE,
    assets: Object.fromEntries(Object.entries(assets).sort(([a], [b]) => a.localeCompare(b))),
    thumbs: Object.fromEntries(Object.entries(thumbs).sort(([a], [b]) => a.localeCompare(b))),
  };

  atomicWriteJson(RUNTIME_MAP_JSON_PATH, runtimeMap);
  return runtimeMap;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const map = buildRuntimeMapFromManifest();
  const size = fs.statSync(RUNTIME_MAP_JSON_PATH).size;
  console.log(
    `Generated ${path.relative(REPO_ROOT, RUNTIME_MAP_JSON_PATH)}: ` +
      `${Object.keys(map.assets).length} canonical assets, ` +
      `${Object.keys(map.thumbs).length} thumbnail mappings (${formatBytes(size)}).`,
  );
}
