import fs from 'node:fs';
import path from 'node:path';
import { PROVINCES, PROVINCES_BY_ID } from '../../src/data/provinces.ts';
import { LANDMARKS, LANDMARKS_BY_ID } from '../../src/data/landmarks.ts';
import { DISTRICTS } from '../../src/data/districts.ts';
import { DATA_SOURCES } from '../../src/data/sources.ts';
import { HISTORICAL_PERIODS } from '../../src/data/historical-periods.ts';
import { PHOTO_MANIFEST, MODEL_MANIFEST } from '../../src/data/media.ts';
import {
  DistrictRecordSchema,
  HistoricalPeriodSchema,
  LandmarkSchema,
  ModelEntrySchema,
  PhotoEntrySchema,
  ProvinceProfileSchema,
} from '../../src/schemas/atlas.schema.ts';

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

// 7. Validate GeoJSON files exist & parse cleanly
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
console.log(`  Provinces:          ${PROVINCES.length}`);
console.log(`  Districts (ADM2):   ${DISTRICTS.length}`);
console.log(`  Landmarks:          ${LANDMARKS.length} (covering ${provsWithLandmarks.size}/25 provinces)`);
console.log(`  Temples/Arch sites: ${LANDMARKS.filter((l) => l.templeMeta).length}`);
console.log(`  Historical periods: ${HISTORICAL_PERIODS.length}`);
console.log(`  Verified photos:    ${PHOTO_MANIFEST.photos.length}`);
console.log(`  Licensed 3D models: ${MODEL_MANIFEST.models.length}`);

if (errors > 0) {
  console.error(`\nFAILED with ${errors} validation error(s).`);
  process.exit(1);
}
console.log('\nALL DATA VALIDATIONS PASSED!');
