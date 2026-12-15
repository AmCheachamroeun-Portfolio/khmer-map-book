import runtimeMapRaw from '@/data/generated/cloudinary-runtime-map.json';

/**
 * Centralized Media URL Resolution Service
 *
 * All migrated content imagery (provinces, landmarks, temples, landscapes,
 * historical archives, museum plates, ancient inscriptions, 360° cubemap faces)
 * resolves through this single adapter backed by the verified compact
 * `cloudinary-runtime-map.json` manifest (cloud `df3cyznc`, namespace `khmer-map-book/`).
 *
 * Zero upload credentials or backend services are required at runtime.
 * Unmigrated local assets (`/brand/*`, `/models/*`, `/geo/*`, `/audio/*`) remain local.
 */

export type MediaProviderMode = 'local' | 'remote-manifest';

export type ImageUsagePreset =
  | 'thumbnail'
  | 'book-cover'
  | 'landmark-card'
  | 'province-card'
  | 'detail'
  | 'hero'
  | 'panorama-face';

export interface MediaAssetReference {
  localPath: string;
  remoteUrl?: string | null;
}

export interface CloudinaryRuntimeEntry {
  /** Public ID suffix after `khmer-map-book/` */
  p: string;
  /** Cloudinary version number */
  v: number;
  /** Original natural width in pixels */
  w: number;
  /** Original natural height in pixels */
  h: number;
  /** 0 = standard photo, 1 = archival/museum/inscription (uncropped), 2 = 360° panorama face */
  k: 0 | 1 | 2;
}

interface CloudinaryRuntimeMap {
  cloudName: string;
  namespace: string;
  assets: Record<string, CloudinaryRuntimeEntry>;
  thumbs: Record<string, string>;
}

const RUNTIME_MAP = runtimeMapRaw as unknown as CloudinaryRuntimeMap;

export const CLOUDINARY_CLOUD_NAME = RUNTIME_MAP.cloudName;
export const CLOUDINARY_NAMESPACE = RUNTIME_MAP.namespace;
export const CLOUDINARY_DELIVERY_BASE = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload`;
export const CLOUDINARY_TRUSTED_PREFIX = `${CLOUDINARY_DELIVERY_BASE}/`;

/** Controlled responsive width ladder to prevent unbounded Cloudinary transformation usage */
export const CLOUDINARY_CONTROLLED_WIDTHS = [200, 400, 480, 640, 1200, 1920] as const;
export type ControlledWidth = (typeof CLOUDINARY_CONTROLLED_WIDTHS)[number];

interface PresetConfig {
  defaultWidth: ControlledWidth | null;
  ladder: readonly ControlledWidth[];
  defaultSizes: string;
}

const PRESET_CONFIG: Record<ImageUsagePreset, PresetConfig> = {
  thumbnail: {
    defaultWidth: 200,
    ladder: [200, 400],
    defaultSizes: '64px',
  },
  'book-cover': {
    defaultWidth: 400,
    ladder: [200, 400, 640],
    defaultSizes: '(max-width: 640px) 180px, 260px',
  },
  'landmark-card': {
    defaultWidth: 480,
    ladder: [200, 480, 640],
    defaultSizes: '(max-width: 640px) 50vw, 340px',
  },
  'province-card': {
    defaultWidth: 640,
    ladder: [400, 640, 1200],
    defaultSizes: '(max-width: 640px) 100vw, 480px',
  },
  detail: {
    defaultWidth: 1200,
    ladder: [480, 640, 1200],
    defaultSizes: '(max-width: 768px) 100vw, 960px',
  },
  hero: {
    defaultWidth: 1920,
    ladder: [640, 1200, 1920],
    defaultSizes: '100vw',
  },
  'panorama-face': {
    defaultWidth: null,
    ladder: [],
    defaultSizes: '1024px',
  },
};

function getDefaultProviderMode(): MediaProviderMode {
  const metaEnv = (import.meta as { env?: Record<string, string | undefined> }).env;
  const override = metaEnv?.VITE_MEDIA_PROVIDER_MODE;
  if (override === 'local') return 'local';
  return 'remote-manifest';
}

export const DEFAULT_PROVIDER_MODE: MediaProviderMode = getDefaultProviderMode();

export interface ResolvedCloudinaryLookup {
  canonicalPath: string;
  entry: CloudinaryRuntimeEntry;
  isThumbInput: boolean;
}

export interface ResponsiveImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  isCloudinary: boolean;
  isUncroppedArchival: boolean;
  canonicalPath: string;
}

/**
 * Look up a local `/images/...` path (either canonical full path or legacy `-thumb.webp` path)
 * in the compact verified Cloudinary runtime map.
 */
export function lookupCloudinaryAsset(pathStr: string): ResolvedCloudinaryLookup | null {
  if (!pathStr) return null;
  const normalized = normalizeLocalPath(pathStr);
  if (!normalized.startsWith('/images/')) return null;

  const direct = RUNTIME_MAP.assets[normalized];
  if (direct) {
    return { canonicalPath: normalized, entry: direct, isThumbInput: false };
  }

  const canonicalFromThumb = RUNTIME_MAP.thumbs[normalized];
  if (canonicalFromThumb && RUNTIME_MAP.assets[canonicalFromThumb]) {
    return {
      canonicalPath: canonicalFromThumb,
      entry: RUNTIME_MAP.assets[canonicalFromThumb],
      isThumbInput: true,
    };
  }

  return null;
}

/**
 * Build a Cloudinary delivery URL using `f_auto,q_auto` and optional `c_limit,w_<width>`.
 * Never upscales beyond the asset's natural width and never crops or resizes panoramas.
 */
export function buildCloudinaryDeliveryUrl(
  entry: CloudinaryRuntimeEntry,
  targetWidth: ControlledWidth | null,
): string {
  const publicId = `${CLOUDINARY_NAMESPACE}/${entry.p}`;

  // Panoramas (k === 2) or null targetWidth: preserve exact original dimensions, zero cropping/resizing
  if (entry.k === 2 || targetWidth === null || targetWidth >= entry.w) {
    return `${CLOUDINARY_DELIVERY_BASE}/f_auto,q_auto/v${entry.v}/${publicId}`;
  }

  return `${CLOUDINARY_DELIVERY_BASE}/f_auto,q_auto,c_limit,w_${targetWidth}/v${entry.v}/${publicId}`;
}

/**
 * Resolve an image URL (canonical or legacy `-thumb.webp`) to its optimized Cloudinary
 * delivery URL (or local path if unmigrated or `mode === 'local'`).
 */
export function resolveImageUrl(
  pathOrRef: string | MediaAssetReference,
  preset?: ImageUsagePreset,
  mode: MediaProviderMode = DEFAULT_PROVIDER_MODE,
): string {
  const rawPath = typeof pathOrRef === 'string' ? pathOrRef : pathOrRef.localPath;
  if (!rawPath) return '';

  if (
    typeof pathOrRef !== 'string' &&
    mode === 'remote-manifest' &&
    pathOrRef.remoteUrl &&
    pathOrRef.remoteUrl.startsWith('https://')
  ) {
    return pathOrRef.remoteUrl;
  }

  if (mode === 'local') {
    return normalizeLocalPath(rawPath);
  }

  const lookup = lookupCloudinaryAsset(rawPath);
  if (!lookup) {
    return normalizeLocalPath(rawPath);
  }

  const effectivePreset: ImageUsagePreset =
    lookup.entry.k === 2
      ? 'panorama-face'
      : preset ?? (lookup.isThumbInput ? 'landmark-card' : 'detail');

  return buildCloudinaryDeliveryUrl(lookup.entry, PRESET_CONFIG[effectivePreset].defaultWidth);
}

/**
 * Resolve complete responsive image attributes (`src`, `srcSet`, `sizes`, natural `width`/`height`)
 * using controlled widths without upscaling.
 */
export function resolveImageResponsiveProps(
  pathStr: string,
  preset?: ImageUsagePreset,
  customSizes?: string,
  mode: MediaProviderMode = DEFAULT_PROVIDER_MODE,
): ResponsiveImageProps {
  const normalized = normalizeLocalPath(pathStr);
  const lookup = mode === 'remote-manifest' ? lookupCloudinaryAsset(normalized) : null;

  if (!lookup) {
    return {
      src: normalized,
      isCloudinary: false,
      isUncroppedArchival: false,
      canonicalPath: normalized,
    };
  }

  const { entry, isThumbInput, canonicalPath } = lookup;
  const effectivePreset: ImageUsagePreset =
    entry.k === 2
      ? 'panorama-face'
      : preset ?? (isThumbInput ? 'landmark-card' : 'detail');

  const cfg = PRESET_CONFIG[effectivePreset];
  const src = buildCloudinaryDeliveryUrl(entry, cfg.defaultWidth);

  if (entry.k === 2 || cfg.ladder.length === 0) {
    return {
      src,
      width: entry.w,
      height: entry.h,
      isCloudinary: true,
      isUncroppedArchival: true,
      canonicalPath,
    };
  }

  const candidates = new Map<number, string>();
  for (const w of cfg.ladder) {
    if (w < entry.w) {
      candidates.set(w, buildCloudinaryDeliveryUrl(entry, w));
    } else {
      // Never upscale — emit natural width descriptor at most once
      if (!candidates.has(entry.w)) {
        candidates.set(entry.w, buildCloudinaryDeliveryUrl(entry, null));
      }
    }
  }

  const sorted = [...candidates.entries()].sort((a, b) => a[0] - b[0]);
  const srcSet = sorted.length > 1 ? sorted.map(([w, url]) => `${url} ${w}w`).join(', ') : undefined;

  return {
    src,
    srcSet,
    sizes: srcSet ? (customSizes ?? cfg.defaultSizes) : undefined,
    width: entry.w,
    height: entry.h,
    isCloudinary: true,
    isUncroppedArchival: entry.k === 1,
    canonicalPath,
  };
}

/**
 * Resolve a deduplicated list of Cloudinary delivery URLs to cache when a user
 * explicitly saves a province, landmark, or story chapter for offline reading.
 */
export function resolveOfflineImageUrls(
  paths: string[],
  presets: readonly ImageUsagePreset[] = ['landmark-card', 'detail'],
  mode: MediaProviderMode = DEFAULT_PROVIDER_MODE,
): string[] {
  const out = new Set<string>();
  const seenCanonicals = new Set<string>();

  for (const p of paths) {
    if (!p) continue;
    if (mode === 'local') {
      out.add(normalizeLocalPath(p));
      continue;
    }

    const lookup = lookupCloudinaryAsset(p);
    if (!lookup) {
      out.add(normalizeLocalPath(p));
      continue;
    }

    if (seenCanonicals.has(lookup.canonicalPath)) continue;
    seenCanonicals.add(lookup.canonicalPath);

    if (lookup.entry.k === 2) {
      out.add(buildCloudinaryDeliveryUrl(lookup.entry, null));
    } else {
      for (const preset of presets) {
        out.add(buildCloudinaryDeliveryUrl(lookup.entry, PRESET_CONFIG[preset].defaultWidth));
      }
    }
  }

  return [...out];
}

/**
 * Check whether a URL belongs to Khmer Map Book's trusted Cloudinary delivery prefix.
 */
export function isTrustedCloudinaryImageUrl(url: string): boolean {
  if (!url.startsWith(CLOUDINARY_TRUSTED_PREFIX)) return false;
  return url.includes(`/${CLOUDINARY_NAMESPACE}/`);
}

/**
 * Resolve a generic media asset path (image, audio, model, panorama) or manifest object.
 */
export function resolveMediaUrl(
  asset: string | MediaAssetReference,
  mode: MediaProviderMode = DEFAULT_PROVIDER_MODE,
): string {
  if (typeof asset === 'string') {
    if (mode === 'remote-manifest' && lookupCloudinaryAsset(asset)) {
      return resolveImageUrl(asset, undefined, mode);
    }
    return normalizeLocalPath(asset);
  }
  if (mode === 'remote-manifest' && asset.remoteUrl && asset.remoteUrl.startsWith('https://')) {
    return asset.remoteUrl;
  }
  if (mode === 'remote-manifest' && lookupCloudinaryAsset(asset.localPath)) {
    return resolveImageUrl(asset.localPath, undefined, mode);
  }
  return normalizeLocalPath(asset.localPath);
}

/**
 * Resolve an audio asset URL from a manifest entry (supports both v1 `src` and v2 `localPath` / `remoteUrl`).
 * Audio remains local unless an explicit verified `remoteUrl` is populated in `public/audio/manifest.json`.
 */
export function resolveAudioUrl(asset: {
  src?: string;
  localPath?: string;
  remoteUrl?: string | null;
}): string {
  const local = asset.localPath ?? asset.src ?? '';
  return resolveMediaUrl({ localPath: local, remoteUrl: asset.remoteUrl });
}

/** Expose runtime map statistics for verification and tests */
export function getCloudinaryRuntimeStats() {
  return {
    cloudName: CLOUDINARY_CLOUD_NAME,
    namespace: CLOUDINARY_NAMESPACE,
    canonicalCount: Object.keys(RUNTIME_MAP.assets).length,
    thumbnailMappingCount: Object.keys(RUNTIME_MAP.thumbs).length,
    canonicalPaths: Object.keys(RUNTIME_MAP.assets),
    thumbnailPaths: Object.keys(RUNTIME_MAP.thumbs),
  };
}

function normalizeLocalPath(pathStr: string): string {
  if (!pathStr) return '';
  if (pathStr.startsWith('http://') || pathStr.startsWith('https://') || pathStr.startsWith('data:')) {
    return pathStr;
  }
  return pathStr.startsWith('/') ? pathStr : `/${pathStr}`;
}
