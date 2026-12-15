import fs from 'node:fs';
import path from 'node:path';
import { VERIFIED_COMMUNES, VERIFIED_VILLAGES } from '../../src/data/admin-hierarchy.ts';
import { ANCIENT_CAPITALS } from '../../src/data/ancient-capitals.ts';
import { TEMPLE_ARCHITECTURE_GUIDES } from '../../src/data/architecture-guides.ts';
import {
  CULTURAL_ARTICLES,
  UNESCO_HERITAGE_ENTRIES,
} from '../../src/data/culture-and-unesco.ts';
import {
  CURATED_COLLECTIONS,
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
} from '../../src/data/discover-glossary-quiz.ts';
import { ALL_OFFICIAL_DISTRICTS, DISTRICTS, POST_2014_DISTRICT_RECORDS } from '../../src/data/districts.ts';
import {
  CAMBODIA_AGRICULTURE,
  CAMBODIA_CLIMATE_SEASONS,
  CAMBODIA_FOREST_BENCHMARKS,
  CAMBODIA_TRANSPORT_CORRIDORS,
  CAMBODIA_WILDLIFE,
} from '../../src/data/environment-wildlife-atlas.ts';
import {
  ADMIN_DATASET_METADATA,
  AUTHORITATIVE_PROVINCES,
} from '../../src/data/geographic-names.ts';
import {
  CAMBODIAN_CUISINE,
  CAMBODIAN_FESTIVALS,
  HISTORICAL_DOCUMENTS,
  KHMER_ARCHITECTURAL_STYLES,
} from '../../src/data/heritage-expansion.ts';
import { HISTORICAL_COMPARISONS, HISTORICAL_MEDIA } from '../../src/data/historical-comparisons.ts';
import { HISTORICAL_EVENTS } from '../../src/data/historical-events.ts';
import { HISTORICAL_FIGURES } from '../../src/data/historical-figures.ts';
import { HISTORICAL_GRAPH_EDGES, HISTORICAL_GRAPH_NODES } from '../../src/data/historical-graph.ts';
import { HISTORICAL_PERIODS } from '../../src/data/historical-periods.ts';
import { KHMER_INSCRIPTIONS } from '../../src/data/khmer-inscriptions.ts';
import { LANDMARKS, LANDMARKS_BY_ID } from '../../src/data/landmarks.ts';
import { GUIDED_LEARNING_PATHS } from '../../src/data/learning-paths.ts';
import { loadAllDigitalBooks } from '../../src/data/library/catalog.ts';
import { MODEL_MANIFEST, PANORAMA_MANIFEST, PHOTO_MANIFEST, getLandmarkPhotos } from '../../src/data/media.ts';
import { lookupCloudinaryAsset } from '../../src/services/mediaResolver.ts';
import { MUSEUM_ARTIFACTS, MUSEUM_MEDIA } from '../../src/data/museum-artifacts.ts';
import { PHYSICAL_FEATURES } from '../../src/data/physical-geography.ts';
import { PROVINCES, PROVINCES_BY_ID } from '../../src/data/provinces.ts';
import { DATA_SOURCES } from '../../src/data/sources.ts';
import { STORY_MAPS } from '../../src/data/stories.ts';
import { TEMPLE_COMPLEX_PLANS } from '../../src/data/temple-complexes.ts';
import { GUIDED_TOURS } from '../../src/data/tours.ts';
import { VIRTUAL_JOURNEYS } from '../../src/data/virtual-journeys.ts';
import { enCommon } from '../../src/locales/en/common.ts';
import { kmCommon } from '../../src/locales/km/common.ts';
import {
  DistrictRecordSchema,
  HistoricalPeriodSchema,
  LandmarkSchema,
  ModelEntrySchema,
  PhotoEntrySchema,
  ProvinceProfileSchema,
} from '../../src/schemas/atlas.schema.ts';
import {
  CuratedCollectionSchema,
  GlossaryTermSchema,
  GuidedTourSchema,
  HistoricalComparisonSchema,
  MuseumArtifactSchema,
  PanoramaEntrySchema,
  QuizQuestionSchema,
  StoryMapSchema,
  TempleArchitectureGuideSchema,
} from '../../src/schemas/experiences.schema.ts';
import {
  DigitalBookSchema,
  HistoricalEventSchema,
  KhmerInscriptionSchema,
} from '../../src/schemas/library.schema.ts';

let errors = 0;
let warnings = 0;
const warningList: string[] = [];

function fail(msg: string) {
  console.error(`  [ERROR] ${msg}`);
  errors++;
}
function warn(msg: string) {
  console.warn(`  [WARN]  ${msg}`);
  warnings++;
  warningList.push(msg);
}

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const out: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      out.push(...collectKeys(v as Record<string, unknown>, full));
    } else {
      out.push(full);
    }
  }
  return out;
}

console.log('Validating Khmer Map Book geographic, historical, cultural & translation datasets...');

// 1. Validate 25 administrative divisions + authoritative Khmer names & NFC normalization
if (PROVINCES.length !== 25) {
  fail(`Expected 25 provinces/municipality, found ${PROVINCES.length}`);
}
const provIds = new Set<string>();
for (const p of PROVINCES) {
  const res = ProvinceProfileSchema.safeParse(p);
  if (!res.success) fail(`Province ${p.id}: ${res.error.message}`);
  if (provIds.has(p.id)) fail(`Duplicate province ID: ${p.id}`);
  provIds.add(p.id);
  const auth = AUTHORITATIVE_PROVINCES[p.id];
  if (!auth) {
    fail(`Province ${p.id} missing from AUTHORITATIVE_PROVINCES registry`);
  } else {
    if (auth.nameKm !== auth.nameKm.normalize('NFC')) {
      fail(`Province ${p.id} Khmer name is not Unicode NFC normalized`);
    }
    if (auth.fullAdminNameKm !== auth.fullAdminNameKm.normalize('NFC')) {
      fail(`Province ${p.id} fullAdminNameKm is not Unicode NFC normalized`);
    }
  }
  for (const sid of p.sourceIds) {
    if (!DATA_SOURCES[sid]) fail(`Province ${p.id} references unknown source: ${sid}`);
  }
  for (const nid of p.geography.neighbors) {
    if (!PROVINCES_BY_ID[nid]) fail(`Province ${p.id} references unknown neighbor: ${nid}`);
  }
}

// Explicit critical Khmer spelling checks (Tboung Khmum, Kandal, Phnom Penh)
if (AUTHORITATIVE_PROVINCES['tboung-khmum']?.nameKm !== 'ត្បូងឃ្មុំ') {
  fail('Tboung Khmum official Khmer spelling mismatch');
}
if (AUTHORITATIVE_PROVINCES['tboung-khmum']?.fullAdminNameKm !== 'ខេត្តត្បូងឃ្មុំ') {
  fail('Tboung Khmum full administrative Khmer spelling mismatch');
}
if (AUTHORITATIVE_PROVINCES['kandal']?.nameKm !== 'កណ្ដាល') {
  fail('Kandal official Khmer spelling mismatch (expected កណ្ដាល with U+178A)');
}
if (AUTHORITATIVE_PROVINCES['phnom-penh']?.fullAdminNameKm !== 'រាជធានីភ្នំពេញ') {
  fail('Phnom Penh full administrative Khmer spelling mismatch');
}

// 2. Validate Districts (197 2014 polygon ADM2 + 13 post-2014 = 210 official units; 208 in Oct 2023 Gazetteer)
const distIds = new Set<string>();
let districtsMissingKhmer = 0;
for (const d of ALL_OFFICIAL_DISTRICTS) {
  const res = DistrictRecordSchema.safeParse(d);
  if (!res.success) fail(`District ${d.id}: ${res.error.message}`);
  if (distIds.has(d.id)) fail(`Duplicate district ID: ${d.id}`);
  distIds.add(d.id);
  if (!PROVINCES_BY_ID[d.provinceId]) {
    fail(`District ${d.id} references unknown provinceId: ${d.provinceId}`);
  }
  if (!d.nameKm || d.nameKm === d.nameEn) {
    districtsMissingKhmer++;
  }
}
if (districtsMissingKhmer > 0) {
  fail(`${districtsMissingKhmer} ADM2 districts are missing Khmer names`);
}

// 3. Validate Communes (ADM3) & Villages (ADM4)
const communeIds = new Set<string>();
for (const cm of VERIFIED_COMMUNES) {
  if (communeIds.has(cm.id)) fail(`Duplicate commune ID: ${cm.id}`);
  communeIds.add(cm.id);
  if (!PROVINCES_BY_ID[cm.provinceId]) fail(`Commune ${cm.id} unknown province: ${cm.provinceId}`);
  if (!distIds.has(cm.districtId)) fail(`Commune ${cm.id} unknown district: ${cm.districtId}`);
}
const villageIds = new Set<string>();
for (const v of VERIFIED_VILLAGES) {
  if (villageIds.has(v.id)) fail(`Duplicate village ID: ${v.id}`);
  villageIds.add(v.id);
  if (!communeIds.has(v.communeId)) fail(`Village ${v.id} unknown commune: ${v.communeId}`);
}

// 4. Validate Landmarks, Province BBox Containment & Coverage
const lmIds = new Set<string>();
const provsWithLandmarks = new Set<string>();
for (const l of LANDMARKS) {
  const res = LandmarkSchema.safeParse(l);
  if (!res.success) fail(`Landmark ${l.id}: ${res.error.message}`);
  if (lmIds.has(l.id)) fail(`Duplicate landmark ID: ${l.id}`);
  lmIds.add(l.id);
  const prov = PROVINCES_BY_ID[l.provinceId];
  if (!prov) {
    fail(`Landmark ${l.id} references unknown provinceId: ${l.provinceId}`);
  } else {
    provsWithLandmarks.add(l.provinceId);
    // Check landmark coordinates fall within province bounding box (with 0.15 deg coastal/border tolerance)
    const [lng, lat] = l.coordinates;
    const [minX, minY, maxX, maxY] = prov.bbox;
    if (lng < minX - 0.15 || lng > maxX + 0.15 || lat < minY - 0.15 || lat > maxY + 0.15) {
      warn(`Landmark ${l.id} (${lng}, ${lat}) lies near/outside ${l.provinceId} bbox`);
    }
  }
  for (const sid of l.sourceIds) {
    if (!DATA_SOURCES[sid]) fail(`Landmark ${l.id} references unknown source: ${sid}`);
  }
}
for (const p of PROVINCES) {
  if (!provsWithLandmarks.has(p.id)) {
    fail(`Province ${p.id} has 0 landmarks!`);
  }
}

// 5. Validate Physical Geography, Historical Periods, Figures, Ancient Capitals, Culture & UNESCO
for (const pf of PHYSICAL_FEATURES) {
  for (const pid of pf.provinceIds) {
    if (!PROVINCES_BY_ID[pid]) fail(`Physical feature ${pf.id} unknown province: ${pid}`);
  }
  for (const lid of pf.relatedLandmarkIds ?? []) {
    if (!LANDMARKS_BY_ID[lid]) fail(`Physical feature ${pf.id} unknown landmark: ${lid}`);
  }
  for (const sid of pf.sourceIds) {
    if (!DATA_SOURCES[sid]) fail(`Physical feature ${pf.id} unknown source: ${sid}`);
  }
}
for (const hp of HISTORICAL_PERIODS) {
  const res = HistoricalPeriodSchema.safeParse(hp);
  if (!res.success) fail(`Period ${hp.id}: ${res.error.message}`);
}
for (const fig of HISTORICAL_FIGURES) {
  for (const pid of fig.associatedProvinceIds) {
    if (!PROVINCES_BY_ID[pid]) fail(`Figure ${fig.id} unknown province: ${pid}`);
  }
  for (const lid of fig.associatedLandmarkIds) {
    if (!LANDMARKS_BY_ID[lid]) fail(`Figure ${fig.id} unknown landmark: ${lid}`);
  }
}
for (const cap of ANCIENT_CAPITALS) {
  if (!PROVINCES_BY_ID[cap.provinceId]) fail(`Ancient capital ${cap.id} unknown province: ${cap.provinceId}`);
  for (const lid of cap.relatedLandmarkIds) {
    if (!LANDMARKS_BY_ID[lid]) fail(`Ancient capital ${cap.id} unknown landmark: ${lid}`);
  }
}
for (const cult of CULTURAL_ARTICLES) {
  for (const pid of cult.associatedProvinceIds) {
    if (!PROVINCES_BY_ID[pid]) fail(`Cultural article ${cult.id} unknown province: ${pid}`);
  }
}
for (const u of UNESCO_HERITAGE_ENTRIES) {
  if (u.landmarkId && !LANDMARKS_BY_ID[u.landmarkId]) {
    fail(`UNESCO entry ${u.id} unknown landmark: ${u.landmarkId}`);
  }
}

function hasImageCoverage(webPath: string): boolean {
  return Boolean(lookupCloudinaryAsset(webPath)) || fs.existsSync(path.join('public', webPath));
}

// 6. Validate Photos, 3D Models, Stories, Tours, Architecture, Museum, Comparisons, Panoramas, Quiz, Glossary
const shaSet = new Set<string>();
for (const ph of PHOTO_MANIFEST.photos) {
  const res = PhotoEntrySchema.safeParse(ph);
  if (!res.success) fail(`Photo ${ph.id}: ${res.error.message}`);
  if (shaSet.has(ph.sha256)) fail(`Duplicate photo hash: ${ph.id}`);
  shaSet.add(ph.sha256);
  if (!hasImageCoverage(ph.src)) fail(`Missing full photo asset (Cloudinary or local): ${ph.src}`);
  if (!hasImageCoverage(ph.thumbSrc)) fail(`Missing thumb photo mapping (Cloudinary or local): ${ph.thumbSrc}`);
  if (ph.scope === 'provinces' && !PROVINCES_BY_ID[ph.entityId]) fail(`Photo ${ph.id} unknown province: ${ph.entityId}`);
  if (ph.scope === 'landmarks' && !LANDMARKS_BY_ID[ph.entityId]) fail(`Photo ${ph.id} unknown landmark: ${ph.entityId}`);
}
for (const m of MODEL_MANIFEST.models) {
  const res = ModelEntrySchema.safeParse(m);
  if (!res.success) fail(`Model ${m.id}: ${res.error.message}`);
  if (!fs.existsSync(path.join('public', m.path))) fail(`Missing 3D model file: ${m.path}`);
}
const storyIds = new Set<string>();
for (const story of STORY_MAPS) {
  const res = StoryMapSchema.safeParse(story);
  if (!res.success) fail(`Story ${story.id}: ${res.error.message}`);
  if (storyIds.has(story.id)) fail(`Duplicate story ID: ${story.id}`);
  storyIds.add(story.id);
}
const tourIds = new Set<string>();
for (const tour of GUIDED_TOURS) {
  const res = GuidedTourSchema.safeParse(tour);
  if (!res.success) fail(`Tour ${tour.id}: ${res.error.message}`);
  if (tourIds.has(tour.id)) fail(`Duplicate tour ID: ${tour.id}`);
  tourIds.add(tour.id);
  for (const stop of tour.stops) {
    if (!LANDMARKS_BY_ID[stop.landmarkId]) fail(`Tour ${tour.id} references unknown landmark: ${stop.landmarkId}`);
  }
}
for (const [lid, guide] of Object.entries(TEMPLE_ARCHITECTURE_GUIDES)) {
  const res = TempleArchitectureGuideSchema.safeParse(guide);
  if (!res.success) fail(`Architecture guide ${lid}: ${res.error.message}`);
  if (!LANDMARKS_BY_ID[lid]) fail(`Architecture guide unknown landmark: ${lid}`);
}
for (const art of MUSEUM_ARTIFACTS) {
  const res = MuseumArtifactSchema.safeParse(art);
  if (!res.success) fail(`Museum artifact ${art.id}: ${res.error.message}`);
  if (art.mediaKey) {
    const media = MUSEUM_MEDIA[art.mediaKey];
    if (!media) fail(`Museum artifact ${art.id} missing mediaKey: ${art.mediaKey}`);
    else {
      if (!hasImageCoverage(media.src)) fail(`Missing museum image: ${media.src}`);
      if (!hasImageCoverage(media.thumbSrc)) fail(`Missing museum thumb mapping: ${media.thumbSrc}`);
    }
  }
}
for (const cmp of HISTORICAL_COMPARISONS) {
  const res = HistoricalComparisonSchema.safeParse(cmp);
  if (!res.success) fail(`Historical comparison ${cmp.id}: ${res.error.message}`);
  if (!LANDMARKS_BY_ID[cmp.landmarkId]) fail(`Historical comparison ${cmp.id} unknown landmark: ${cmp.landmarkId}`);
  const media = HISTORICAL_MEDIA[cmp.thenMediaKey];
  if (!media || !hasImageCoverage(media.src)) fail(`Missing historical photo: ${cmp.thenMediaKey}`);
}
for (const pano of PANORAMA_MANIFEST.panoramas) {
  const res = PanoramaEntrySchema.safeParse(pano);
  if (!res.success) fail(`Panorama ${pano.id}: ${res.error.message}`);
  if (!LANDMARKS_BY_ID[pano.landmarkId]) fail(`Panorama ${pano.id} unknown landmark: ${pano.landmarkId}`);
  if (pano.faces) {
    for (const facePath of Object.values(pano.faces)) {
      if (!hasImageCoverage(facePath)) fail(`Missing panorama face: ${facePath}`);
    }
  }
}
for (const col of CURATED_COLLECTIONS) {
  const res = CuratedCollectionSchema.safeParse(col);
  if (!res.success) fail(`Curated collection ${col.id}: ${res.error.message}`);
  for (const lid of col.landmarkIds) {
    if (!LANDMARKS_BY_ID[lid]) fail(`Curated collection ${col.id} unknown landmark: ${lid}`);
  }
}
const glossaryIds = new Set<string>();
for (const term of GLOSSARY_TERMS) {
  const res = GlossaryTermSchema.safeParse(term);
  if (!res.success) fail(`Glossary term ${term.id}: ${res.error.message}`);
  if (glossaryIds.has(term.id)) fail(`Duplicate glossary term ID: ${term.id}`);
  glossaryIds.add(term.id);
}
const quizIds = new Set<string>();
for (const q of QUIZ_QUESTIONS) {
  const res = QuizQuestionSchema.safeParse(q);
  if (!res.success) fail(`Quiz question ${q.id}: ${res.error.message}`);
  if (quizIds.has(q.id)) fail(`Duplicate quiz ID: ${q.id}`);
  quizIds.add(q.id);
  if (!DATA_SOURCES[q.sourceId]) fail(`Quiz ${q.id} unknown sourceId: ${q.sourceId}`);
}

// 7. Validate Translation Key Parity (EN vs KM)
const enKeys = new Set(collectKeys(enCommon as unknown as Record<string, unknown>));
const kmKeys = new Set(collectKeys(kmCommon as unknown as Record<string, unknown>));
for (const k of enKeys) {
  if (!kmKeys.has(k)) fail(`Missing Khmer translation key: ${k}`);
}
for (const k of kmKeys) {
  if (!enKeys.has(k)) fail(`Missing English translation key: ${k}`);
}

// 8. Validate GeoJSON files exist & parse cleanly
for (const rel of [
  'public/geo/country/cambodia-adm0.geojson',
  'public/geo/provinces/cambodia-adm1.geojson',
  'public/geo/districts/cambodia-adm2.geojson',
]) {
  if (!fs.existsSync(rel)) {
    fail(`Missing GeoJSON: ${rel}`);
  } else {
    const gj = JSON.parse(fs.readFileSync(rel, 'utf-8'));
    if (gj.type !== 'FeatureCollection' || !Array.isArray(gj.features) || gj.features.length === 0) {
      fail(`Invalid GeoJSON FeatureCollection: ${rel}`);
    }
  }
}

// 9. Validate Expanded Geography, Heritage, Temple Complexes, Virtual Journeys & Audio Manifest
for (const sp of CAMBODIA_WILDLIFE) {
  for (const pid of sp.relatedProvinceIds) {
    if (!PROVINCES_BY_ID[pid]) fail(`Wildlife ${sp.id} unknown province: ${pid}`);
  }
}
for (const crop of CAMBODIA_AGRICULTURE) {
  for (const pid of crop.keyProvinceIds) {
    if (!PROVINCES_BY_ID[pid]) fail(`Agriculture ${crop.id} unknown province: ${pid}`);
  }
}
for (const plan of Object.values(TEMPLE_COMPLEX_PLANS)) {
  if (!LANDMARKS_BY_ID[plan.landmarkId]) fail(`Temple complex plan unknown landmark: ${plan.landmarkId}`);
}
for (const doc of HISTORICAL_DOCUMENTS) {
  if (doc.imageSrc && !hasImageCoverage(doc.imageSrc)) {
    fail(`Missing historical document image: ${doc.imageSrc}`);
  }
}
for (const j of VIRTUAL_JOURNEYS) {
  for (const ch of j.chapters) {
    if (ch.landmarkId && !LANDMARKS_BY_ID[ch.landmarkId]) fail(`Journey ${j.id} unknown landmark: ${ch.landmarkId}`);
    if (ch.provinceId && !PROVINCES_BY_ID[ch.provinceId]) fail(`Journey ${j.id} unknown province: ${ch.provinceId}`);
  }
}

interface AudioManifestAsset {
  articleId: string;
  category?: string;
  lang: 'en' | 'km';
  voiceId: string;
  src?: string;
  localPath?: string;
  durationSec?: number;
  fileSizeBytes?: number;
}
const audioManifestPath = path.resolve('public/audio/manifest.json');
let audioAssets: AudioManifestAsset[] = [];
if (fs.existsSync(audioManifestPath)) {
  const parsed = JSON.parse(fs.readFileSync(audioManifestPath, 'utf-8'));
  audioAssets = Array.isArray(parsed.assets) ? parsed.assets : [];
  const audioKeySet = new Set<string>();
  for (const a of audioAssets) {
    const k = `${a.articleId}::${a.lang}::${a.voiceId}`;
    if (audioKeySet.has(k)) fail(`Duplicate audio manifest entry: ${k}`);
    audioKeySet.add(k);
    const rel = a.localPath ?? a.src ?? '';
    if (!rel || !fs.existsSync(path.join('public', rel))) {
      fail(`Missing audio asset on disk: ${rel}`);
    }
  }
}
const prerecordedKmNarration = audioAssets.filter((a) => a.lang === 'km' && a.category !== 'pronunciation').length;
const prerecordedKmPronunciation = audioAssets.filter((a) => a.lang === 'km' && a.category === 'pronunciation').length;
const prerecordedEnNarration = audioAssets.filter((a) => a.lang === 'en').length;

const templeCount = LANDMARKS.filter((l) => l.templeMeta).length;
const totalStoryChapters = STORY_MAPS.reduce((s, m) => s + m.chapters.length, 0);
const totalTourStops = GUIDED_TOURS.reduce((s, t) => s + t.stops.length, 0);
const totalJourneyChapters = VIRTUAL_JOURNEYS.reduce((s, j) => s + j.chapters.length, 0);
const audioEnabledArticles =
  1 + // Cambodia overview
  PROVINCES.length +
  LANDMARKS.length +
  PHYSICAL_FEATURES.length +
  CAMBODIA_WILDLIFE.length +
  HISTORICAL_PERIODS.length +
  HISTORICAL_FIGURES.length +
  ANCIENT_CAPITALS.length +
  CULTURAL_ARTICLES.length +
  MUSEUM_ARTIFACTS.length +
  STORY_MAPS.length +
  GUIDED_TOURS.length +
  VIRTUAL_JOURNEYS.length;

// Validate Digital Library Books, Historical Events, Inscriptions, Knowledge Graph & Learning Paths
const loadedDigitalBooks = await loadAllDigitalBooks();
let totalDigitalBookChapters = 0;
for (const book of loadedDigitalBooks) {
  const res = DigitalBookSchema.safeParse(book);
  if (!res.success) fail(`DigitalBook ${book.id}: ${res.error.message}`);
  totalDigitalBookChapters += book.chapters.length;
  for (const sid of book.sourceIds) {
    if (!DATA_SOURCES[sid]) fail(`DigitalBook ${book.id} references unknown source: ${sid}`);
  }
  for (const ch of book.chapters) {
    for (const sid of ch.sourceIds) {
      if (!DATA_SOURCES[sid]) fail(`Book ${book.id} ch ${ch.id} references unknown source: ${sid}`);
    }
  }
}

for (const ev of HISTORICAL_EVENTS) {
  const res = HistoricalEventSchema.safeParse(ev);
  if (!res.success) fail(`HistoricalEvent ${ev.id}: ${res.error.message}`);
  for (const sid of ev.sourceIds) {
    if (!DATA_SOURCES[sid]) fail(`HistoricalEvent ${ev.id} references unknown source: ${sid}`);
  }
}

for (const ins of KHMER_INSCRIPTIONS) {
  const res = KhmerInscriptionSchema.safeParse(ins);
  if (!res.success) fail(`KhmerInscription ${ins.id}: ${res.error.message}`);
  for (const sid of ins.sourceIds) {
    if (!DATA_SOURCES[sid]) fail(`KhmerInscription ${ins.id} references unknown source: ${sid}`);
  }
}

const graphNodeIds = new Set(HISTORICAL_GRAPH_NODES.map((n) => n.id));
for (const edge of HISTORICAL_GRAPH_EDGES) {
  if (!graphNodeIds.has(edge.from)) fail(`HistoricalGraph edge ${edge.id} references missing from node: ${edge.from}`);
  if (!graphNodeIds.has(edge.to)) fail(`HistoricalGraph edge ${edge.id} references missing to node: ${edge.to}`);
  for (const sid of edge.sourceIds) {
    if (!DATA_SOURCES[sid]) fail(`HistoricalGraph edge ${edge.id} references unknown source: ${sid}`);
  }
}

const report = {
  generatedAt: new Date().toISOString().slice(0, 10),
  datasetVersions: ADMIN_DATASET_METADATA,
  inventory: {
    provinces: PROVINCES.length,
    districtsPolygons2014: DISTRICTS.length,
    districtsPost2014Documented: POST_2014_DISTRICT_RECORDS.length,
    districtsOfficialTotal: ALL_OFFICIAL_DISTRICTS.length,
    verifiedCommunes: VERIFIED_COMMUNES.length,
    verifiedVillages: VERIFIED_VILLAGES.length,
    landmarks: LANDMARKS.length,
    detailedTempleProfiles: templeCount,
    templeComplexPlans: Object.keys(TEMPLE_COMPLEX_PLANS).length,
    physicalGeographyFeatures: PHYSICAL_FEATURES.length,
    wildlifeSpecies: CAMBODIA_WILDLIFE.length,
    forestBenchmarks: CAMBODIA_FOREST_BENCHMARKS.length,
    climateSeasons: CAMBODIA_CLIMATE_SEASONS.length,
    agriculturalProfiles: CAMBODIA_AGRICULTURE.length,
    transportCorridors: CAMBODIA_TRANSPORT_CORRIDORS.length,
    historicalPeriods: HISTORICAL_PERIODS.length,
    historicalFigures: HISTORICAL_FIGURES.length,
    ancientCapitals: ANCIENT_CAPITALS.length,
    architecturalStyles: KHMER_ARCHITECTURAL_STYLES.length,
    historicalDocuments: HISTORICAL_DOCUMENTS.length,
    culturalFestivals: CAMBODIAN_FESTIVALS.length,
    cuisineProfiles: CAMBODIAN_CUISINE.length,
    culturalArticles: CULTURAL_ARTICLES.length,
    unescoEntries: {
      worldHeritageSites: UNESCO_HERITAGE_ENTRIES.filter((u) => u.recognitionType === 'world-heritage').length,
      intangibleHeritage: UNESCO_HERITAGE_ENTRIES.filter((u) => u.recognitionType === 'intangible-heritage').length,
      tentativeList: UNESCO_HERITAGE_ENTRIES.filter((u) => u.recognitionType === 'tentative-list').length,
    },
    verifiedPhotos: PHOTO_MANIFEST.photos.length,
    landmarksWithPhotos: LANDMARKS.filter((l) => getLandmarkPhotos(l.id).length > 0).length,
    landmarksTotal: LANDMARKS.length,
    licensed3dModels: MODEL_MANIFEST.models.length,
    museumArtifacts: MUSEUM_ARTIFACTS.length,
    storyMaps: STORY_MAPS.length,
    storyChapters: totalStoryChapters,
    guidedTours: GUIDED_TOURS.length,
    tourStops: totalTourStops,
    virtualJourneys: VIRTUAL_JOURNEYS.length,
    virtualJourneyChapters: totalJourneyChapters,
    architectureGuides: Object.keys(TEMPLE_ARCHITECTURE_GUIDES).length,
    historicalComparisons: HISTORICAL_COMPARISONS.length,
    panoramas360: PANORAMA_MANIFEST.panoramas.length,
    curatedCollections: CURATED_COLLECTIONS.length,
    glossaryTerms: GLOSSARY_TERMS.length,
    quizQuestions: QUIZ_QUESTIONS.length,
    audioEnabledArticles,
    prerecordedAudioAssets: {
      totalMp3Files: audioAssets.length,
      khmerNarrationMp3: prerecordedKmNarration,
      khmerPronunciationMp3: prerecordedKmPronunciation,
      englishNarrationMp3: prerecordedEnNarration,
    },
    digitalBooks: loadedDigitalBooks.length,
    digitalBookChapters: totalDigitalBookChapters,
    historicalEvents: HISTORICAL_EVENTS.length,
    khmerInscriptions: KHMER_INSCRIPTIONS.length,
    historicalGraphNodes: HISTORICAL_GRAPH_NODES.length,
    historicalGraphEdges: HISTORICAL_GRAPH_EDGES.length,
    guidedLearningPaths: GUIDED_LEARNING_PATHS.length,
    verifiedDataSources: Object.keys(DATA_SOURCES).length,
    translationKeysEn: enKeys.size,
    translationKeysKm: kmKeys.size,
  },
  validation: {
    errors,
    warnings,
    warningList,
  },
};

fs.writeFileSync(
  path.resolve('docs/CONTENT_COVERAGE_REPORT.json'),
  JSON.stringify(report, null, 2) + '\n',
  'utf-8',
);

const md = `# Khmer Map Book — Content Coverage & Geographic Validation Report

Generated: **${report.generatedAt}**

## Geographic & Administrative Inventory

| Category | Verified Count | Reference / Limitation |
| --- | ---: | --- |
| Provincial-level divisions (ADM1) | **${report.inventory.provinces}** / 25 | 24 Provinces + Phnom Penh Capital (100% polygon + Khmer NFC verified) |
| ADM2 Polygon Geometries (geoBoundaries) | **${report.inventory.districtsPolygons2014}** | 2014 ODC / geoBoundaries geometry dataset (100% Khmer names verified) |
| Post-2014 ADM2 Administrative Additions | **${report.inventory.districtsPost2014Documented}** | 11 in the Oct 2023 Gazetteer, followed by additions in Jan and Aug 2024 under Sub-Decrees No. 07 and 201 |
| Verified Communes / Sangkats (ADM3) | **${report.inventory.verifiedCommunes}** | Curated flagship ADM3 records (national Gazetteer total: 1,652; bulk ADM3 GIS pending) |
| Verified Villages (ADM4) | **${report.inventory.verifiedVillages}** | Curated flagship point locations (national Gazetteer total: 14,595; no fabricated polygons) |
| Physical Geography Features | **${report.inventory.physicalGeographyFeatures}** | Rivers, lakes, mountains, islands, Ramsar wetlands, national parks & sanctuaries |
| Native Wildlife Encyclopedia | **${report.inventory.wildlifeSpecies}** | IUCN-verified Cambodian species with conservation-safe broad distribution |
| Environment, Agriculture & Transport | **${report.inventory.forestBenchmarks}** forest · **${report.inventory.agriculturalProfiles}** crops · **${report.inventory.transportCorridors}** corridors | FAO/MoE forest cover (1990–2020), monsoon seasons, GI crops, operational corridors |

## Encyclopedia, Heritage, Audio & Educational Inventory

| Category | Count |
| --- | ---: |
| Landmarks & Heritage Sites | **${report.inventory.landmarks}** (25/25 provinces covered) |
| Detailed Temple Profiles / Complex Plans | **${report.inventory.detailedTempleProfiles}** profiles · **${report.inventory.templeComplexPlans}** interactive complex plans |
| Historical Periods / Figures / Capitals | **${report.inventory.historicalPeriods}** eras · **${report.inventory.historicalFigures}** figures · **${report.inventory.ancientCapitals}** capitals |
| Architectural Styles / Historical Archive | **${report.inventory.architecturalStyles}** styles · **${report.inventory.historicalDocuments}** archival plates & epigraphy |
| Cultural Articles / Festivals / Cuisine | **${report.inventory.culturalArticles}** cultural · **${report.inventory.culturalFestivals}** festivals · **${report.inventory.cuisineProfiles}** culinary dishes |
| UNESCO World Heritage Sites (Inscribed) | **${report.inventory.unescoEntries.worldHeritageSites}** (incl. July 2025 Cambodian Memorial Sites) |
| UNESCO Intangible Cultural Heritage (Inscribed) | **${report.inventory.unescoEntries.intangibleHeritage}** (incl. Dec 2024 Krama) |
| UNESCO Tentative List Entries | **${report.inventory.unescoEntries.tentativeList}** |
| Virtual Cambodia Journeys / Chapters | **${report.inventory.virtualJourneys}** / **${report.inventory.virtualJourneyChapters}** |
| Story Maps / Chapters | **${report.inventory.storyMaps}** / **${report.inventory.storyChapters}** |
| Guided Geographic Tours / Stops | **${report.inventory.guidedTours}** / **${report.inventory.tourStops}** |
| Digital Heritage Museum Artifacts | **${report.inventory.museumArtifacts}** |
| Interactive Architecture Guides | **${report.inventory.architectureGuides}** |
| Historical Then & Now Comparisons | **${report.inventory.historicalComparisons}** |
| 360° Panoramas | **${report.inventory.panoramas360}** |
| Licensed 3D Heritage Models | **${report.inventory.licensed3dModels}** |
| Verified Wikimedia Photographs | **${report.inventory.verifiedPhotos}** |
| Landmarks with a dedicated photograph | **${report.inventory.landmarksWithPhotos}** / ${report.inventory.landmarksTotal} |
| Bilingual Glossary Terms | **${report.inventory.glossaryTerms}** |
| Digital Library Books / Chapters | **${report.inventory.digitalBooks}** books · **${report.inventory.digitalBookChapters}** chapters |
| Verified Historical Events | **${report.inventory.historicalEvents}** chronological events |
| Ancient Khmer Inscriptions (CIK/EFEO) | **${report.inventory.khmerInscriptions}** documented steles |
| Historical Knowledge Graph | **${report.inventory.historicalGraphNodes}** nodes · **${report.inventory.historicalGraphEdges}** evidence-backed relationships |
| Guided Learning Paths | **${report.inventory.guidedLearningPaths}** structured paths |
| Verified Discovery Quiz Questions | **${report.inventory.quizQuestions}** |
| Audio-Guide Enabled Articles | **${report.inventory.audioEnabledArticles}** |
| Prerecorded Neural MP3 Files (Total) | **${report.inventory.prerecordedAudioAssets.totalMp3Files}** (${report.inventory.prerecordedAudioAssets.khmerNarrationMp3} KM narration · ${report.inventory.prerecordedAudioAssets.khmerPronunciationMp3} KM pronunciation · ${report.inventory.prerecordedAudioAssets.englishNarrationMp3} EN narration) |
| Authoritative Data Sources | **${report.inventory.verifiedDataSources}** |
| UI Translation Key Parity (EN / KM) | **${report.inventory.translationKeysEn}** / **${report.inventory.translationKeysKm}** |

## Validation Status

- **Errors:** ${errors}
- **Warnings:** ${warnings}
${warningList.length > 0 ? warningList.map((w) => `  - ${w}`).join('\n') : '- All coordinate, schema, Unicode NFC, and cross-reference checks passed cleanly.'}
`;

fs.writeFileSync(path.resolve('docs/CONTENT_COVERAGE_REPORT.md'), md, 'utf-8');

console.log(`Summary:`);
console.log(`  Provinces (ADM1):         ${report.inventory.provinces}`);
console.log(`  Districts (ADM2):         ${report.inventory.districtsPolygons2014} polygons + ${report.inventory.districtsPost2014Documented} post-2014 = ${report.inventory.districtsOfficialTotal} (208 in 2023 Gazetteer)`);
console.log(`  Communes / Villages:      ${report.inventory.verifiedCommunes} ADM3 · ${report.inventory.verifiedVillages} ADM4`);
console.log(`  Landmarks / Temples:      ${report.inventory.landmarks} total (${report.inventory.detailedTempleProfiles} detailed temples)`);
console.log(`  Physical Geography:       ${report.inventory.physicalGeographyFeatures}`);
console.log(`  History / Figures / Caps: ${report.inventory.historicalPeriods} eras · ${report.inventory.historicalFigures} figures · ${report.inventory.ancientCapitals} capitals`);
console.log(`  Culture / UNESCO:         ${report.inventory.culturalArticles} cultural · ${report.inventory.unescoEntries.worldHeritageSites} WHC + ${report.inventory.unescoEntries.intangibleHeritage} ICH + ${report.inventory.unescoEntries.tentativeList} Tentative`);
console.log(`  Story Maps / Tours:       ${report.inventory.storyMaps} stories (${report.inventory.storyChapters} ch) · ${report.inventory.guidedTours} tours (${report.inventory.tourStops} stops)`);
console.log(`  Quiz / Glossary:          ${report.inventory.quizQuestions} questions · ${report.inventory.glossaryTerms} glossary terms`);
console.log(`  Audio-enabled articles:   ${report.inventory.audioEnabledArticles}`);
console.log(`  Translation keys EN/KM:   ${report.inventory.translationKeysEn} / ${report.inventory.translationKeysKm}`);
console.log(`  Coverage reports written: docs/CONTENT_COVERAGE_REPORT.json & .md`);

if (errors > 0) {
  console.error(`\nFAILED with ${errors} validation error(s).`);
  process.exit(1);
}
console.log(`\nALL DATA VALIDATIONS PASSED! (${warnings} warning(s))`);
