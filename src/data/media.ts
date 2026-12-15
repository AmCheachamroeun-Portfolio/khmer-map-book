import photoManifestRaw from '@/data/generated/photo-manifest.json';
import panoramaManifestRaw from '@/data/generated/panorama-manifest.json';
import modelsManifestRaw from '../../public/models/manifest.json';
import type { ModelEntry, PhotoEntry } from '@/schemas/atlas.schema';
import type { PanoramaEntry } from '@/schemas/experiences.schema';

interface PhotoManifest {
  generatedAt: string;
  totalPhotos: number;
  photos: PhotoEntry[];
}

interface ModelManifest {
  generatedAt: string;
  models: ModelEntry[];
}

interface PanoramaManifest {
  generatedAt: string;
  panoramas: PanoramaEntry[];
}

export const PHOTO_MANIFEST = photoManifestRaw as PhotoManifest;
export const MODEL_MANIFEST = modelsManifestRaw as ModelManifest;
export const PANORAMA_MANIFEST = panoramaManifestRaw as unknown as PanoramaManifest;

const photosByEntity = new Map<string, PhotoEntry[]>();
for (const photo of PHOTO_MANIFEST.photos) {
  const key = `${photo.scope}:${photo.entityId}`;
  const list = photosByEntity.get(key) ?? [];
  list.push(photo);
  photosByEntity.set(key, list);
}

export function getProvincePhotos(provinceId: string): PhotoEntry[] {
  return photosByEntity.get(`provinces:${provinceId}`) ?? [];
}

/**
 * Registry records that describe the same physical site as another record share that record's
 * photographs instead of duplicating image files (the data validator forbids duplicate hashes).
 * `prasat-ta-prohm-bati` and `tonle-bati` are two entries for Ta Prohm at Tonle Bati, Takeo.
 */
export const LANDMARK_PHOTO_ALIASES: Readonly<Record<string, string>> = {
  'prasat-ta-prohm-bati': 'tonle-bati',
};

export function getLandmarkPhotos(landmarkId: string): PhotoEntry[] {
  const own = photosByEntity.get(`landmarks:${landmarkId}`);
  if (own) return own;
  const alias = LANDMARK_PHOTO_ALIASES[landmarkId];
  return (alias && photosByEntity.get(`landmarks:${alias}`)) || [];
}

export function getLeadPhoto(landmarkId?: string, provinceId?: string): PhotoEntry | undefined {
  if (landmarkId) return getLandmarkPhotos(landmarkId)[0];
  if (provinceId) return getProvincePhotos(provinceId)[0];
  return undefined;
}

export function hasLandmarkPhotos(landmarkId: string): boolean {
  return getLandmarkPhotos(landmarkId).length > 0;
}

export const MODELS_BY_ID: Record<string, ModelEntry> = Object.fromEntries(
  MODEL_MANIFEST.models.map((m) => [m.id, m]),
);

export function getModelById(modelId?: string): ModelEntry | undefined {
  if (!modelId) return undefined;
  return MODELS_BY_ID[modelId];
}

export function getPanoramaForLandmark(landmarkId: string): PanoramaEntry | undefined {
  return PANORAMA_MANIFEST.panoramas.find((p) => p.landmarkId === landmarkId);
}
