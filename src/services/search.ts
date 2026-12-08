import Fuse from 'fuse.js';
import { DISTRICTS } from '@/data/districts';
import { LANDMARK_CATEGORY_META, LANDMARKS } from '@/data/landmarks';
import { PROVINCES } from '@/data/provinces';

export interface SearchItem {
  id: string;
  type: 'province' | 'landmark' | 'district';
  titleEn: string;
  titleKm: string;
  subtitleEn: string;
  subtitleKm: string;
  provinceId: string;
  keywords: string;
  coordinates: [number, number];
  category?: string;
}

const SEARCH_CORPUS: SearchItem[] = [
  ...PROVINCES.map((p) => ({
    id: p.id,
    type: 'province' as const,
    titleEn: p.name.en,
    titleKm: p.name.km,
    subtitleEn: p.isCapitalMunicipality
      ? `Capital Municipality · ${p.isoCode}`
      : `Province · Capital: ${p.capital.en}`,
    subtitleKm: p.isCapitalMunicipality
      ? `រាជធានី · ${p.isoCode}`
      : `ខេត្ត · ទីរួមខេត្ត៖ ${p.capital.km}`,
    provinceId: p.id,
    keywords: [p.name.en, p.name.km, p.capital.en, p.capital.km, p.isoCode, p.region].join(' '),
    coordinates: p.coordinates,
  })),
  ...LANDMARKS.map((l) => {
    const cat = LANDMARK_CATEGORY_META[l.category];
    return {
      id: l.id,
      type: 'landmark' as const,
      titleEn: l.name.en,
      titleKm: l.name.km,
      subtitleEn: cat.en,
      subtitleKm: cat.km,
      provinceId: l.provinceId,
      category: l.category,
      keywords: [
        l.name.en,
        l.name.km,
        cat.en,
        cat.km,
        l.districtName ?? '',
        l.periodId ?? '',
        ...(l.templeMeta?.alternativeNames ?? []),
        l.templeMeta?.associatedKing.en ?? '',
        l.templeMeta?.associatedKing.km ?? '',
        l.templeMeta?.architecturalStyle.en ?? '',
      ].join(' '),
      coordinates: l.coordinates,
    };
  }),
  ...DISTRICTS.map((d) => ({
    id: d.id,
    type: 'district' as const,
    titleEn: d.nameEn,
    titleKm: d.nameEn,
    subtitleEn: `${d.adminType === 'khan' ? 'Khan' : d.adminType === 'municipality' ? 'Municipality' : 'District'} · ${d.provinceNameEn}`,
    subtitleKm: `${d.adminType === 'khan' ? 'ខណ្ឌ' : d.adminType === 'municipality' ? 'ក្រុង' : 'ស្រុក'} · ${d.provinceNameKm}`,
    provinceId: d.provinceId,
    keywords: `${d.nameEn} ${d.provinceNameEn} ${d.provinceNameKm}`,
    coordinates: d.centroid,
  })),
];

const fuse = new Fuse(SEARCH_CORPUS, {
  keys: [
    { name: 'titleEn', weight: 0.45 },
    { name: 'titleKm', weight: 0.45 },
    { name: 'keywords', weight: 0.3 },
    { name: 'subtitleEn', weight: 0.15 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 1,
});

export interface GroupedSearchResults {
  provinces: SearchItem[];
  landmarks: SearchItem[];
  districts: SearchItem[];
  total: number;
}

export function searchAtlas(query: string, limitPerGroup = 6): GroupedSearchResults {
  const q = query.trim();
  if (!q) {
    return { provinces: [], landmarks: [], districts: [], total: 0 };
  }
  const hits = fuse.search(q, { limit: 35 }).map((r) => r.item);
  const provinces = hits.filter((i) => i.type === 'province').slice(0, limitPerGroup);
  const landmarks = hits.filter((i) => i.type === 'landmark').slice(0, limitPerGroup);
  const districts = hits.filter((i) => i.type === 'district').slice(0, limitPerGroup);
  return {
    provinces,
    landmarks,
    districts,
    total: provinces.length + landmarks.length + districts.length,
  };
}
