import { EXPANSION_LANDMARKS } from '@/data/landmarks-expansion';
import { NATURE_AND_CULTURE_LANDMARKS } from '@/data/landmarks-nature-culture';
import { TEMPLE_LANDMARKS } from '@/data/landmarks-temples';
import { TEMPLES_EXPANSION_LANDMARKS } from '@/data/landmarks-temples-expansion';
import {
  getLandmarkIconKey,
  getLandmarkZoomTier,
} from '@/features/map/cartographicIconMeta';
import type { Landmark, LandmarkCategory } from '@/schemas/atlas.schema';

export const LANDMARKS: Landmark[] = [
  ...TEMPLE_LANDMARKS,
  ...TEMPLES_EXPANSION_LANDMARKS,
  ...NATURE_AND_CULTURE_LANDMARKS,
  ...EXPANSION_LANDMARKS,
];

export const LANDMARKS_BY_ID: Record<string, Landmark> = Object.fromEntries(
  LANDMARKS.map((l) => [l.id, l]),
);

export function getLandmarkById(id: string): Landmark | undefined {
  return LANDMARKS_BY_ID[id];
}

export function getLandmarksByProvince(provinceId: string): Landmark[] {
  return LANDMARKS.filter((l) => l.provinceId === provinceId);
}

export const LANDMARK_CATEGORY_META: Record<
  LandmarkCategory,
  { en: string; km: string; color: string; group: 'heritage' | 'nature' | 'culture' }
> = {
  'ancient-temple': { en: 'Ancient Temple', km: 'ប្រាសាទបុរាណ', color: '#A5824E', group: 'heritage' },
  'archaeological-site': { en: 'Archaeological Site', km: 'ស្ថានីយបុរាណវិទ្យា', color: '#8C6239', group: 'heritage' },
  'historical-monument': { en: 'Historical Monument', km: 'វិមានប្រវត្តិសាស្ត្រ', color: '#9E7440', group: 'heritage' },
  'religious-site': { en: 'Religious Site', km: 'ទីសក្ការៈសាសនា', color: '#B0894B', group: 'culture' },
  'cultural-landmark': { en: 'Cultural Landmark', km: 'ទីតាំងវប្បធម៌', color: '#7D6A52', group: 'culture' },
  museum: { en: 'Museum', km: 'សារមន្ទីរ', color: '#6E5A4F', group: 'culture' },
  mountain: { en: 'Mountain', km: 'ភ្នំ និងជួរភ្នំ', color: '#2F5E52', group: 'nature' },
  waterfall: { en: 'Waterfall', km: 'ទឹកជ្រោះ', color: '#457B9D', group: 'nature' },
  'national-park': { en: 'National Park', km: 'ឧទ្យានជាតិ', color: '#1F5C48', group: 'nature' },
  wildlife: { en: 'Wildlife Sanctuary', km: 'ជម្រកសត្វព្រៃ', color: '#3A7D5C', group: 'nature' },
  lake: { en: 'Lake', km: 'បឹងធម្មជាតិ', color: '#4B8299', group: 'nature' },
  river: { en: 'River & Wetland', km: 'ទន្លេ និងដីសើម', color: '#3E738C', group: 'nature' },
  island: { en: 'Island', km: 'កោះសមុទ្រ', color: '#508991', group: 'nature' },
  beach: { en: 'Beach', km: 'ឆ្នេរសមុទ្រ', color: '#5A949E', group: 'nature' },
  'natural-landscape': { en: 'Natural Landscape', km: 'ទេសភាពធម្មជាតិ', color: '#3D6B59', group: 'nature' },
};

export function buildLandmarksGeoJson(items: Landmark[] = LANDMARKS) {
  return {
    type: 'FeatureCollection' as const,
    features: items.map((l) => ({
      type: 'Feature' as const,
      id: l.id,
      geometry: {
        type: 'Point' as const,
        coordinates: l.coordinates,
      },
      properties: {
        id: l.id,
        nameEn: l.name.en,
        nameKm: l.name.km,
        provinceId: l.provinceId,
        category: l.category,
        categoryGroup: LANDMARK_CATEGORY_META[l.category].group,
        color: LANDMARK_CATEGORY_META[l.category].color,
        periodId: l.periodId ?? '',
        unescoStatus: l.unescoStatus,
        has3dModel: Boolean(l.modelId),
        iconKey: getLandmarkIconKey(l.id, l.category),
        iconTier: getLandmarkZoomTier(l.id, l.unescoStatus, l.category),
      },
    })),
  };
}
