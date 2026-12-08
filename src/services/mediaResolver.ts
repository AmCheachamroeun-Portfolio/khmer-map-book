/**
 * Centralized Media URL Resolution Service
 *
 * All media assets (photos, prerecorded audio, 3D models, panoramas, archival images)
 * resolve through this single adapter so the application remains local-first during
 * development while enabling a clean future CDN/Cloudinary migration without changing
 * individual articles or UI components.
 *
 * No external credentials or remote uploads are configured here.
 */

export type MediaProviderMode = 'local' | 'remote-manifest';

export interface MediaAssetReference {
  localPath: string;
  remoteUrl?: string | null;
}

const DEFAULT_PROVIDER_MODE: MediaProviderMode = 'local';

/**
 * Resolve a local asset path (e.g. "/audio/km/provinces/siem-reap-km.mp3" or "/images/...")
 * or a media reference object with optional future remoteUrl.
 */
export function resolveMediaUrl(
  asset: string | MediaAssetReference,
  mode: MediaProviderMode = DEFAULT_PROVIDER_MODE,
): string {
  if (typeof asset === 'string') {
    return normalizeLocalPath(asset);
  }
  if (mode === 'remote-manifest' && asset.remoteUrl && asset.remoteUrl.startsWith('https://')) {
    return asset.remoteUrl;
  }
  return normalizeLocalPath(asset.localPath);
}

/**
 * Resolve an audio asset URL from a manifest entry (supports both v1 `src` and v2 `localPath` / `remoteUrl`).
 */
export function resolveAudioUrl(asset: {
  src?: string;
  localPath?: string;
  remoteUrl?: string | null;
}): string {
  const local = asset.localPath ?? asset.src ?? '';
  return resolveMediaUrl({ localPath: local, remoteUrl: asset.remoteUrl });
}

function normalizeLocalPath(pathStr: string): string {
  if (!pathStr) return '';
  if (pathStr.startsWith('http://') || pathStr.startsWith('https://') || pathStr.startsWith('data:')) {
    return pathStr;
  }
  return pathStr.startsWith('/') ? pathStr : `/${pathStr}`;
}
