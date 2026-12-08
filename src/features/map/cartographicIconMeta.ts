import type { LandmarkCategory } from '@/schemas/atlas.schema';

export const SIGNATURE_LANDMARK_ICONS: Record<
  string,
  {
    tier: 1;
    palette: 'heritage' | 'monument' | 'royal' | 'museum';
    label: string;
  }
> = {
  'angkor-wat': { tier: 1, palette: 'heritage', label: 'Angkor Wat' },
  bayon: { tier: 1, palette: 'heritage', label: 'Bayon' },
  'ta-prohm': { tier: 1, palette: 'heritage', label: 'Ta Prohm' },
  'banteay-srei': { tier: 1, palette: 'heritage', label: 'Banteay Srei' },
  'preah-vihear-temple': { tier: 1, palette: 'heritage', label: 'Preah Vihear' },
  'koh-ker': { tier: 1, palette: 'heritage', label: 'Koh Ker' },
  'sambor-prei-kuk': { tier: 1, palette: 'heritage', label: 'Sambor Prei Kuk' },
  'banteay-chhmar': { tier: 1, palette: 'heritage', label: 'Banteay Chhmar' },
  'royal-palace': { tier: 1, palette: 'royal', label: 'Royal Palace' },
  'independence-monument': { tier: 1, palette: 'monument', label: 'Independence Monument' },
  'national-museum-of-cambodia': { tier: 1, palette: 'museum', label: 'National Museum' },
  oudong: { tier: 1, palette: 'royal', label: 'Oudong' },
  'wat-phnom': { tier: 1, palette: 'monument', label: 'Wat Phnom' },
};

const TIER_1_NATURE_IDS = new Set([
  'tonle-sap',
  'phnom-aural',
  'cardamom-mountains',
  'koh-rong',
  'bokor-mountain',
  'kampi-mekong-dolphins',
  'virachey-national-park',
  'yeak-laom-lake',
]);

export function getLandmarkIconKey(landmarkId: string, category: LandmarkCategory): string {
  if (SIGNATURE_LANDMARK_ICONS[landmarkId]) return `sig:${landmarkId}`;
  return `cat:${category}`;
}

export function getLandmarkZoomTier(
  landmarkId: string,
  unescoStatus: string,
  category: LandmarkCategory,
): 1 | 2 | 3 {
  if (SIGNATURE_LANDMARK_ICONS[landmarkId] || TIER_1_NATURE_IDS.has(landmarkId)) return 1;
  if (
    unescoStatus === 'world-heritage' ||
    unescoStatus === 'tentative' ||
    category === 'national-park' ||
    category === 'mountain' ||
    category === 'island' ||
    category === 'lake'
  ) {
    return 2;
  }
  return 3;
}
