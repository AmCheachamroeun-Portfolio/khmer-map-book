import fs from 'node:fs';
import path from 'node:path';
import { TEMPLE_ARCHITECTURE_GUIDES } from '../../src/data/architecture-guides.ts';
import {
  CURATED_COLLECTIONS,
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
} from '../../src/data/discover-glossary-quiz.ts';
import { DISTRICTS } from '../../src/data/districts.ts';
import { HISTORICAL_COMPARISONS, HISTORICAL_MEDIA } from '../../src/data/historical-comparisons.ts';
import { HISTORICAL_PERIODS } from '../../src/data/historical-periods.ts';
import { LANDMARKS, LANDMARKS_BY_ID } from '../../src/data/landmarks.ts';
import { MODEL_MANIFEST, PANORAMA_MANIFEST, PHOTO_MANIFEST } from '../../src/data/media.ts';
import { MUSEUM_ARTIFACTS, MUSEUM_MEDIA } from '../../src/data/museum-artifacts.ts';
import { PROVINCES, PROVINCES_BY_ID } from '../../src/data/provinces.ts';
import { DATA_SOURCES } from '../../src/data/sources.ts';
import { STORY_MAPS } from '../../src/data/stories.ts';
import { GUIDED_TOURS } from '../../src/data/tours.ts';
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

let errors = 0;
function fail(msg: string) {
  console.error(`  [ERROR] ${msg}`);
  errors++;
}

console.log('Validating Khmer Map Book datasets...');

// 1. Validate 25 administrative divisions
if (PROVINCES.length !== 25) {
  fail(`Expected 25 provinces/municipality, found ${PROVINCES.length}`);
}
const provIds = new Set<string>();
for (const p of PROVINCES) {
  const res = ProvinceProfileSchema.safeParse(p);
  if (!res.success) fail(`Province ${p.id}: ${res.error.message}`);
  if (provIds.has(p.id)) fail(`Duplicate province ID: ${p.id}`);
  provIds.add(p.id);
  for (const sid of p.sourceIds) {
    if (!DATA_SOURCES[sid]) fail(`Province ${p.id} references unknown source: ${sid}`);
  }
  for (const nid of p.geography.neighbors) {
    if (!PROVINCES_BY_ID[nid]) fail(`Province ${p.id} references unknown neighbor: ${nid}`);
  }
}

// 2. Validate Districts
const distIds = new Set<string>();
for (const d of DISTRICTS) {
  const res = DistrictRecordSchema.safeParse(d);
  if (!res.success) fail(`District ${d.id}: ${res.error.message}`);
  if (distIds.has(d.id)) fail(`Duplicate district ID: ${d.id}`);
  distIds.add(d.id);
  if (!PROVINCES_BY_ID[d.provinceId]) {
    fail(`District ${d.id} references unknown provinceId: ${d.provinceId}`);
  }
}

// 3. Validate Landmarks & coverage across all 25 provinces
const lmIds = new Set<string>();
const provsWithLandmarks = new Set<string>();
for (const l of LANDMARKS) {
  const res = LandmarkSchema.safeParse(l);
  if (!res.success) fail(`Landmark ${l.id}: ${res.error.message}`);
  if (lmIds.has(l.id)) fail(`Duplicate landmark ID: ${l.id}`);
  lmIds.add(l.id);
  if (!PROVINCES_BY_ID[l.provinceId]) {
    fail(`Landmark ${l.id} references unknown provinceId: ${l.provinceId}`);
  } else {
    provsWithLandmarks.add(l.provinceId);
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

// 4. Validate Historical Periods
for (const hp of HISTORICAL_PERIODS) {
  const res = HistoricalPeriodSchema.safeParse(hp);
  if (!res.success) fail(`Period ${hp.id}: ${res.error.message}`);
}

// 5. Validate Photos & file existence
const shaSet = new Set<string>();
for (const ph of PHOTO_MANIFEST.photos) {
  const res = PhotoEntrySchema.safeParse(ph);
  if (!res.success) fail(`Photo ${ph.id}: ${res.error.message}`);
  if (shaSet.has(ph.sha256)) fail(`Duplicate photo hash: ${ph.id}`);
  shaSet.add(ph.sha256);

  const fullFile = path.join('public', ph.src);
  const thumbFile = path.join('public', ph.thumbSrc);
  if (!fs.existsSync(fullFile)) fail(`Missing full photo file: ${fullFile}`);
  if (!fs.existsSync(thumbFile)) fail(`Missing thumb photo file: ${thumbFile}`);

  if (ph.scope === 'provinces' && !PROVINCES_BY_ID[ph.entityId]) {
    fail(`Photo ${ph.id} points to unknown province: ${ph.entityId}`);
  }
  if (ph.scope === 'landmarks' && !LANDMARKS_BY_ID[ph.entityId]) {
    fail(`Photo ${ph.id} points to unknown landmark: ${ph.entityId}`);
  }
}

// 6. Validate 3D Models & file existence
for (const m of MODEL_MANIFEST.models) {
  const res = ModelEntrySchema.safeParse(m);
  if (!res.success) fail(`Model ${m.id}: ${res.error.message}`);
  const modelFile = path.join('public', m.path);
  if (!fs.existsSync(modelFile)) fail(`Missing 3D model file: ${modelFile}`);
}

// 7. Validate Story Maps
for (const story of STORY_MAPS) {
  const res = StoryMapSchema.safeParse(story);
  if (!res.success) fail(`Story ${story.id}: ${res.error.message}`);
}

// 8. Validate Guided Tours
for (const tour of GUIDED_TOURS) {
  const res = GuidedTourSchema.safeParse(tour);
  if (!res.success) fail(`Tour ${tour.id}: ${res.error.message}`);
}

// 9. Validate Temple Architecture Guides
for (const [lid, guide] of Object.entries(TEMPLE_ARCHITECTURE_GUIDES)) {
  const res = TempleArchitectureGuideSchema.safeParse(guide);
  if (!res.success) fail(`Architecture guide ${lid}: ${res.error.message}`);
  if (!LANDMARKS_BY_ID[lid]) fail(`Architecture guide references unknown landmark: ${lid}`);
}

// 10. Validate Museum Artifacts & media files
for (const art of MUSEUM_ARTIFACTS) {
  const res = MuseumArtifactSchema.safeParse(art);
  if (!res.success) fail(`Museum artifact ${art.id}: ${res.error.message}`);
  if (art.mediaKey) {
    const media = MUSEUM_MEDIA[art.mediaKey];
    if (!media) {
      fail(`Museum artifact ${art.id} missing mediaKey: ${art.mediaKey}`);
    } else {
      if (!fs.existsSync(path.join('public', media.src))) fail(`Missing museum image: ${media.src}`);
      if (!fs.existsSync(path.join('public', media.thumbSrc)))
        fail(`Missing museum thumb: ${media.thumbSrc}`);
    }
  }
}

// 11. Validate Historical Comparisons & archival media files
for (const cmp of HISTORICAL_COMPARISONS) {
  const res = HistoricalComparisonSchema.safeParse(cmp);
  if (!res.success) fail(`Historical comparison ${cmp.id}: ${res.error.message}`);
  if (!LANDMARKS_BY_ID[cmp.landmarkId])
    fail(`Historical comparison ${cmp.id} unknown landmark: ${cmp.landmarkId}`);
  const media = HISTORICAL_MEDIA[cmp.thenMediaKey];
  if (!media) {
    fail(`Historical comparison ${cmp.id} missing thenMediaKey: ${cmp.thenMediaKey}`);
  } else {
    if (!fs.existsSync(path.join('public', media.src)))
      fail(`Missing historical photo: ${media.src}`);
  }
}

// 12. Validate 360° Panoramas & cubemap faces on disk
for (const pano of PANORAMA_MANIFEST.panoramas) {
  const res = PanoramaEntrySchema.safeParse(pano);
  if (!res.success) fail(`Panorama ${pano.id}: ${res.error.message}`);
  if (!LANDMARKS_BY_ID[pano.landmarkId])
    fail(`Panorama ${pano.id} unknown landmark: ${pano.landmarkId}`);
  if (pano.faces) {
    for (const facePath of Object.values(pano.faces)) {
      if (!fs.existsSync(path.join('public', facePath))) {
        fail(`Missing panorama cubemap face: ${facePath}`);
      }
    }
  }
}

// 13. Validate Curated Collections, Glossary Terms & Quiz Questions
for (const col of CURATED_COLLECTIONS) {
  const res = CuratedCollectionSchema.safeParse(col);
  if (!res.success) fail(`Curated collection ${col.id}: ${res.error.message}`);
  for (const lid of col.landmarkIds) {
    if (!LANDMARKS_BY_ID[lid]) fail(`Curated collection ${col.id} unknown landmark: ${lid}`);
  }
}
for (const term of GLOSSARY_TERMS) {
  const res = GlossaryTermSchema.safeParse(term);
  if (!res.success) fail(`Glossary term ${term.id}: ${res.error.message}`);
}
for (const q of QUIZ_QUESTIONS) {
  const res = QuizQuestionSchema.safeParse(q);
  if (!res.success) fail(`Quiz question ${q.id}: ${res.error.message}`);
}

// 14. Validate GeoJSON files exist & parse cleanly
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

console.log(`Summary:`);
console.log(`  Provinces:            ${PROVINCES.length}`);
console.log(`  Districts (ADM2):     ${DISTRICTS.length}`);
console.log(`  Landmarks:            ${LANDMARKS.length} (covering ${provsWithLandmarks.size}/25 provinces)`);
console.log(`  Temples/Arch sites:   ${LANDMARKS.filter((l) => l.templeMeta).length}`);
console.log(`  Historical periods:   ${HISTORICAL_PERIODS.length}`);
console.log(`  Verified photos:      ${PHOTO_MANIFEST.photos.length}`);
console.log(`  Licensed 3D models:   ${MODEL_MANIFEST.models.length}`);
console.log(`  Story Maps:           ${STORY_MAPS.length}`);
console.log(`  Guided Tours:         ${GUIDED_TOURS.length}`);
console.log(`  Architecture Guides:  ${Object.keys(TEMPLE_ARCHITECTURE_GUIDES).length}`);
console.log(`  Museum Artifacts:     ${MUSEUM_ARTIFACTS.length}`);
console.log(`  Historical Then/Now:  ${HISTORICAL_COMPARISONS.length}`);
console.log(`  360° Panoramas:       ${PANORAMA_MANIFEST.panoramas.length}`);
console.log(`  Curated Collections:  ${CURATED_COLLECTIONS.length}`);
console.log(`  Glossary Terms:       ${GLOSSARY_TERMS.length}`);
console.log(`  Quiz Questions:       ${QUIZ_QUESTIONS.length}`);

if (errors > 0) {
  console.error(`\nFAILED with ${errors} validation error(s).`);
  process.exit(1);
}
console.log('\nALL DATA VALIDATIONS PASSED!');
