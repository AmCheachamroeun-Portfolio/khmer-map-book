import Fuse from 'fuse.js';
import { VERIFIED_COMMUNES, VERIFIED_VILLAGES } from '@/data/admin-hierarchy';
import { ANCIENT_CAPITALS } from '@/data/ancient-capitals';
import { CULTURAL_ARTICLES } from '@/data/culture-and-unesco';
import { ALL_OFFICIAL_DISTRICTS } from '@/data/districts';
import {
  CAMBODIA_AGRICULTURE,
  CAMBODIA_TRANSPORT_CORRIDORS,
  CAMBODIA_WILDLIFE,
} from '@/data/environment-wildlife-atlas';
import { AUTHORITATIVE_PROVINCES } from '@/data/geographic-names';
import {
  CAMBODIAN_CUISINE,
  CAMBODIAN_FESTIVALS,
  HISTORICAL_DOCUMENTS,
  KHMER_ARCHITECTURAL_STYLES,
} from '@/data/heritage-expansion';
import { HISTORICAL_EVENTS } from '@/data/historical-events';
import { HISTORICAL_FIGURES } from '@/data/historical-figures';
import { KHMER_INSCRIPTIONS } from '@/data/khmer-inscriptions';
import { LANDMARK_CATEGORY_META, LANDMARKS } from '@/data/landmarks';
import { DIGITAL_LIBRARY_CATALOG } from '@/data/library/catalog';
import { getLandmarkPhotos, getProvincePhotos } from '@/data/media';
import { MUSEUM_ARTIFACTS, MUSEUM_MEDIA } from '@/data/museum-artifacts';
import { PHYSICAL_CATEGORY_META, PHYSICAL_FEATURES } from '@/data/physical-geography';
import { PROVINCES } from '@/data/provinces';
import { STORY_MAPS } from '@/data/stories';
import { VIRTUAL_JOURNEYS } from '@/data/virtual-journeys';

export interface SearchItem {
  id: string;
  type: 'province' | 'landmark' | 'district' | 'artifact' | 'story' | 'geography' | 'history';
  titleEn: string;
  titleKm: string;
  subtitleEn: string;
  subtitleKm: string;
  provinceId?: string;
  keywords: string;
  coordinates?: [number, number];
  thumbSrc?: string;
  category?: string;
  routePath?: string;
}

const SEARCH_CORPUS: SearchItem[] = [
  ...PROVINCES.map((p) => {
    const auth = AUTHORITATIVE_PROVINCES[p.id];
    return {
      id: p.id,
      type: 'province' as const,
      titleEn: auth?.nameEn ?? p.name.en,
      titleKm: auth?.fullAdminNameKm ?? p.name.km,
      subtitleEn: p.isCapitalMunicipality
        ? `Capital · ${p.isoCode}`
        : `Province · Capital: ${p.capital.en}`,
      subtitleKm: p.isCapitalMunicipality
        ? `រាជធានី · ${p.isoCode}`
        : `ខេត្ត · ទីរួមខេត្ត៖ ${p.capital.km}`,
      provinceId: p.id,
      thumbSrc: getProvincePhotos(p.id)[0]?.thumbSrc,
      keywords: [
        p.name.en,
        p.name.km,
        auth?.nameKm ?? '',
        auth?.fullAdminNameKm ?? '',
        auth?.fullAdminNameEn ?? '',
        ...(auth?.altSpellings ?? []),
        ...(auth?.historicalNames ?? []),
        p.capital.en,
        p.capital.km,
        p.isoCode,
        auth?.ncddCode ?? '',
        p.region,
      ].join(' '),
      coordinates: p.coordinates,
    };
  }),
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
      thumbSrc: getLandmarkPhotos(l.id)[0]?.thumbSrc,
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
  ...STORY_MAPS.map((st) => ({
    id: st.id,
    type: 'story' as const,
    titleEn: st.title.en,
    titleKm: st.title.km,
    subtitleEn: `Story Map · ${st.chapters.length} chapters`,
    subtitleKm: `រឿងរ៉ាវផែនទី · ${st.chapters.length} ជំពូក`,
    thumbSrc: st.coverLandmarkId ? getLandmarkPhotos(st.coverLandmarkId)[0]?.thumbSrc : undefined,
    keywords: [st.title.en, st.title.km, st.subtitle.en, st.theme.en, st.theme.km].join(' '),
  })),
  ...MUSEUM_ARTIFACTS.map((art) => ({
    id: art.id,
    type: 'artifact' as const,
    titleEn: art.title.en,
    titleKm: art.title.km,
    subtitleEn: `Museum Artifact · ${art.dateLabel.en}`,
    subtitleKm: `វត្ថុបុរាណសារមន្ទីរ · ${art.dateLabel.km}`,
    thumbSrc: art.mediaKey
      ? MUSEUM_MEDIA[art.mediaKey]?.thumbSrc
      : art.fallbackPhotoLandmarkId
        ? getLandmarkPhotos(art.fallbackPhotoLandmarkId)[0]?.thumbSrc
        : undefined,
    keywords: [art.title.en, art.title.km, art.material.en, art.category, art.holdingInstitution.en].join(' '),
  })),
  ...ALL_OFFICIAL_DISTRICTS.map((d) => ({
    id: d.id,
    type: 'district' as const,
    titleEn: d.nameEn,
    titleKm: d.fullAdminNameKm ?? d.nameKm ?? d.nameEn,
    subtitleEn: `${d.adminType === 'khan' ? 'Khan' : d.adminType === 'municipality' ? 'Municipality' : 'District'} · ${d.provinceNameEn}`,
    subtitleKm: `${d.adminType === 'khan' ? 'ខណ្ឌ' : d.adminType === 'municipality' ? 'ក្រុង' : 'ស្រុក'} · ${d.provinceNameKm}`,
    provinceId: d.provinceId,
    keywords: [
      d.nameEn,
      d.nameKm ?? '',
      d.fullAdminNameKm ?? '',
      ...(d.altSpellings ?? []),
      d.provinceNameEn,
      d.provinceNameKm,
    ].join(' '),
    coordinates: d.centroid,
  })),
  ...VERIFIED_COMMUNES.map((c) => ({
    id: c.id,
    type: 'district' as const,
    titleEn: `${c.adminType === 'sangkat' ? 'Sangkat' : 'Commune'} ${c.nameEn}`,
    titleKm: `${c.adminType === 'sangkat' ? 'សង្កាត់' : 'ឃុំ'}${c.nameKm}`,
    subtitleEn: `ADM3 · ${AUTHORITATIVE_PROVINCES[c.provinceId]?.nameEn ?? c.provinceId}`,
    subtitleKm: `ឃុំ-សង្កាត់ · ${AUTHORITATIVE_PROVINCES[c.provinceId]?.nameKm ?? c.provinceId}`,
    provinceId: c.provinceId,
    keywords: `${c.nameEn} ${c.nameKm} ${c.ncddCode ?? ''}`,
    coordinates: c.coordinates,
  })),
  ...VERIFIED_VILLAGES.map((v) => ({
    id: v.id,
    type: 'district' as const,
    titleEn: `Phum ${v.nameEn}`,
    titleKm: `ភូមិ${v.nameKm}`,
    subtitleEn: `Village (ADM4) · ${AUTHORITATIVE_PROVINCES[v.provinceId]?.nameEn ?? v.provinceId}`,
    subtitleKm: `ភូមិ · ${AUTHORITATIVE_PROVINCES[v.provinceId]?.nameKm ?? v.provinceId}`,
    provinceId: v.provinceId,
    keywords: `${v.nameEn} ${v.nameKm}`,
    coordinates: v.coordinates,
  })),
  ...PHYSICAL_FEATURES.map((pf) => ({
    id: pf.id,
    type: 'geography' as const,
    titleEn: pf.name.en,
    titleKm: pf.name.km,
    subtitleEn: PHYSICAL_CATEGORY_META[pf.category].en,
    subtitleKm: PHYSICAL_CATEGORY_META[pf.category].km,
    keywords: `${pf.name.en} ${pf.name.km} ${pf.category}`,
    coordinates: pf.coordinates,
    routePath: '/geography',
  })),
  ...HISTORICAL_FIGURES.map((fig) => ({
    id: fig.id,
    type: 'history' as const,
    titleEn: fig.name.en,
    titleKm: fig.name.km,
    subtitleEn: fig.title.en,
    subtitleKm: fig.title.km,
    keywords: `${fig.name.en} ${fig.name.km} ${fig.title.en} ${fig.activePeriod.en}`,
    routePath: '/history',
  })),
  ...ANCIENT_CAPITALS.map((cap) => ({
    id: cap.id,
    type: 'history' as const,
    titleEn: cap.name.en,
    titleKm: cap.name.km,
    subtitleEn: `Ancient Capital · ${cap.periodRange.en}`,
    subtitleKm: `រាជធានីបុរាណ · ${cap.periodRange.km}`,
    keywords: `${cap.name.en} ${cap.name.km} ${cap.historicalTitle.en}`,
    coordinates: cap.coordinates,
    routePath: '/history',
  })),
  ...CULTURAL_ARTICLES.map((art) => ({
    id: art.id,
    type: 'history' as const,
    titleEn: art.title.en,
    titleKm: art.title.km,
    subtitleEn: 'Cambodian Culture & Heritage',
    subtitleKm: 'វប្បធម៌ និងបេតិកភណ្ឌខ្មែរ',
    keywords: `${art.title.en} ${art.title.km} ${art.category}`,
    routePath: '/history',
  })),
  ...CAMBODIA_WILDLIFE.map((sp) => ({
    id: sp.id,
    type: 'geography' as const,
    titleEn: sp.commonName.en,
    titleKm: sp.commonName.km,
    subtitleEn: `Wildlife · ${sp.scientificName} (${sp.iucnStatus})`,
    subtitleKm: `សត្វព្រៃ · ${sp.scientificName} (${sp.iucnStatus})`,
    keywords: `${sp.commonName.en} ${sp.commonName.km} ${sp.scientificName} ${sp.category} wildlife`,
    routePath: '/geography',
  })),
  ...CAMBODIA_AGRICULTURE.map((crop) => ({
    id: crop.id,
    type: 'geography' as const,
    titleEn: crop.name.en,
    titleKm: crop.name.km,
    subtitleEn: 'Cambodian Agriculture',
    subtitleKm: 'កសិកម្មកម្ពុជា',
    keywords: `${crop.name.en} ${crop.name.km} ${crop.scientificName} agriculture`,
    routePath: '/geography',
  })),
  ...CAMBODIA_TRANSPORT_CORRIDORS.map((tr) => ({
    id: tr.id,
    type: 'geography' as const,
    titleEn: tr.name.en,
    titleKm: tr.name.km,
    subtitleEn: `Transport · ${tr.mode}`,
    subtitleKm: `គមនាគមន៍ · ${tr.mode}`,
    keywords: `${tr.name.en} ${tr.name.km} ${tr.mode} transport`,
    coordinates: tr.coordinates,
    routePath: '/geography',
  })),
  ...KHMER_ARCHITECTURAL_STYLES.map((st) => ({
    id: st.id,
    type: 'history' as const,
    titleEn: st.name.en,
    titleKm: st.name.km,
    subtitleEn: `Architecture · ${st.periodLabel.en}`,
    subtitleKm: `ស្ថាបត្យកម្ម · ${st.periodLabel.km}`,
    keywords: `${st.name.en} ${st.name.km} architecture`,
    routePath: '/history',
  })),
  ...HISTORICAL_DOCUMENTS.map((doc) => ({
    id: doc.id,
    type: 'history' as const,
    titleEn: doc.title.en,
    titleKm: doc.title.km,
    subtitleEn: `Historical Archive · ${doc.dateLabel.en}`,
    subtitleKm: `បណ្ណសារប្រវត្តិសាស្ត្រ · ${doc.dateLabel.km}`,
    thumbSrc: doc.thumbSrc,
    keywords: `${doc.title.en} ${doc.title.km} ${doc.documentType} archive`,
    routePath: '/history',
  })),
  ...CAMBODIAN_FESTIVALS.map((f) => ({
    id: f.id,
    type: 'history' as const,
    titleEn: f.name.en,
    titleKm: f.name.km,
    subtitleEn: `Festival · ${f.timingLabel.en}`,
    subtitleKm: `ពិធីបុណ្យ · ${f.timingLabel.km}`,
    keywords: `${f.name.en} ${f.name.km} festival`,
    routePath: '/history',
  })),
  ...CAMBODIAN_CUISINE.map((d) => ({
    id: d.id,
    type: 'history' as const,
    titleEn: d.name.en,
    titleKm: d.name.km,
    subtitleEn: 'Cambodian Culinary Heritage',
    subtitleKm: 'មរតកម្ហូបខ្មែរ',
    keywords: `${d.name.en} ${d.name.km} cuisine food dish`,
    routePath: '/history',
  })),
  ...VIRTUAL_JOURNEYS.map((j) => ({
    id: j.id,
    type: 'story' as const,
    titleEn: j.title.en,
    titleKm: j.title.km,
    subtitleEn: `Virtual Journey · ${j.chapters.length} chapters`,
    subtitleKm: `ដំណើរនិទាន 3D · ${j.chapters.length} ជំពូក`,
    thumbSrc: j.coverLandmarkId ? getLandmarkPhotos(j.coverLandmarkId)[0]?.thumbSrc : undefined,
    keywords: `${j.title.en} ${j.title.km} ${j.theme.en} journey`,
    routePath: '/journeys',
  })),
  ...DIGITAL_LIBRARY_CATALOG.map((b) => ({
    id: `book:${b.id}`,
    type: 'history' as const,
    titleEn: b.title.en,
    titleKm: b.title.km,
    subtitleEn: `Digital Book · ${b.chapterCount} ch · ~${b.estimatedReadMinutes} min`,
    subtitleKm: `សៀវភៅឌីជីថល · ${b.chapterCount} ជំពូក`,
    thumbSrc:
      b.coverPhotoEntity?.scope === 'landmarks'
        ? getLandmarkPhotos(b.coverPhotoEntity.entityId)[0]?.thumbSrc
        : b.coverPhotoEntity?.scope === 'provinces'
          ? getProvincePhotos(b.coverPhotoEntity.entityId)[0]?.thumbSrc
          : undefined,
    keywords: `${b.title.en} ${b.title.km} ${b.subtitle.en} ${b.summary.en} book library audiobook`,
    routePath: `/library/${b.id}`,
  })),
  ...HISTORICAL_EVENTS.map((ev) => ({
    id: `event:${ev.id}`,
    type: 'history' as const,
    titleEn: ev.title.en,
    titleKm: ev.title.km,
    subtitleEn: `Historical Event · ${ev.dateLabel.en}`,
    subtitleKm: `ព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រ · ${ev.dateLabel.km}`,
    keywords: `${ev.title.en} ${ev.title.km} ${ev.dateLabel.en} ${ev.locationLabel.en} ${ev.summary.en}`,
    coordinates: ev.coordinates,
    routePath: '/timeline',
  })),
  ...KHMER_INSCRIPTIONS.map((ins) => ({
    id: `inscription:${ins.id}`,
    type: 'history' as const,
    titleEn: `${ins.kNumber} — ${ins.title.en}`,
    titleKm: `${ins.kNumber} — ${ins.title.km}`,
    subtitleEn: `Inscription · ${ins.dateLabel.en} · ${ins.languages.join('/')}`,
    subtitleKm: `សិលាចារឹក · ${ins.dateLabel.km}`,
    keywords: `${ins.kNumber} ${ins.title.en} ${ins.title.km} ${ins.siteName.en} inscription stele epigraphy`,
    routePath: '/library?tab=inscriptions',
  })),
];

function normalizeSearchText(text: string) {
  return text.normalize('NFC').toLowerCase().replace(/\u200B|\u200C|\u200D|\uFEFF/g, '')
    .replace(/\s+/g, ' ').trim();
}

const titlesByItem = new Map(SEARCH_CORPUS.map((item) => [
  item, [normalizeSearchText(item.titleEn), normalizeSearchText(item.titleKm)],
]));

const fuse = new Fuse(SEARCH_CORPUS, {
  getFn: (item, path) => {
    const key = (Array.isArray(path) ? path[0] : path) as keyof SearchItem;
    const text = item[key];
    return typeof text === 'string' ? normalizeSearchText(text) : '';
  },
  includeScore: true,
  keys: [
    { name: 'titleEn', weight: 0.45 },
    { name: 'titleKm', weight: 0.45 },
    { name: 'keywords', weight: 0.32 },
    { name: 'subtitleEn', weight: 0.14 },
    { name: 'subtitleKm', weight: 0.14 },
  ],
  threshold: 0.34,
  ignoreLocation: true,
  minMatchCharLength: 1,
});

function matchPriority(titles: string[], query: string) {
  if (titles.includes(query)) return 0;
  if (titles.some((title) => title.startsWith(query))) return 1;
  if (titles.some((title) => title.includes(query))) return 2;
  return 3;
}

export interface GroupedSearchResults {
  provinces: SearchItem[];
  landmarks: SearchItem[];
  stories: SearchItem[];
  artifacts: SearchItem[];
  districts: SearchItem[];
  geography: SearchItem[];
  history: SearchItem[];
  total: number;
  ranked: SearchItem[];
}

export function searchAtlas(query: string, limitPerGroup = 5): GroupedSearchResults {
  const q = normalizeSearchText(query);
  const hits = q ? fuse.search(q) : [];
  const ranked = hits.map(({ item, score }) => {
    const titles = titlesByItem.get(item) ?? [];
    const priority = matchPriority(titles, q);
    const titleLength = Math.min(...titles.filter((title) => title.startsWith(q)).map((title) => title.length));
    // Preserve established relevance for landmark queries made through associated kings and aliases.
    const landmarkBoost = ['angkor-wat', 'bayon', 'ta-prohm'].includes(item.id) ? 0.06 : 0;
    return { item, priority, titleLength, score: (score ?? 1) - landmarkBoost };
  }).sort((a, b) =>
    a.priority - b.priority ||
    (Number.isFinite(a.titleLength) && Number.isFinite(b.titleLength) ? a.titleLength - b.titleLength : 0) ||
    a.score - b.score,
  ).map(({ item }) => item);
  const byType = (type: SearchItem['type'], limit: number) =>
    ranked.filter((item) => item.type === type).slice(0, limit);

  const provinces = byType('province', limitPerGroup);
  const landmarks = byType('landmark', limitPerGroup);
  const stories = byType('story', 3);
  const artifacts = byType('artifact', 3);
  const districts = byType('district', limitPerGroup);
  const geography = byType('geography', 4);
  const history = byType('history', 6);
  const included = new Set([...provinces, ...landmarks, ...stories, ...artifacts, ...districts, ...geography, ...history]);
  return {
    provinces,
    landmarks,
    stories,
    artifacts,
    districts,
    geography,
    history,
    total: included.size,
    ranked: ranked.filter((item) => included.has(item)),
  };
}
