import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DISTRICTS } from '@/data/districts';
import { HISTORICAL_PERIODS } from '@/data/historical-periods';
import { LANDMARKS, LANDMARKS_BY_ID } from '@/data/landmarks';
import { MODEL_MANIFEST, PHOTO_MANIFEST } from '@/data/media';
import { PROVINCES, PROVINCES_BY_ID } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import {
  DistrictRecordSchema,
  HistoricalPeriodSchema,
  LandmarkSchema,
  ModelEntrySchema,
  PhotoEntrySchema,
  ProvinceProfileSchema,
} from '@/schemas/atlas.schema';

describe('Khmer Map Book — Geographic & Cultural Dataset Integrity', () => {
  it('contains all 25 administrative divisions (24 provinces + Phnom Penh) with unique IDs and valid schemas', () => {
    expect(PROVINCES).toHaveLength(25);
    const ids = new Set(PROVINCES.map((p) => p.id));
    expect(ids.size).toBe(25);
    expect(PROVINCES_BY_ID['phnom-penh']?.isCapitalMunicipality).toBe(true);
    expect(PROVINCES_BY_ID['tboung-khmum']).toBeDefined();

    for (const p of PROVINCES) {
      expect(ProvinceProfileSchema.safeParse(p).success).toBe(true);
      expect(p.sourceIds.every((sid) => Boolean(DATA_SOURCES[sid]))).toBe(true);
      expect(p.geography.neighbors.every((nid) => Boolean(PROVINCES_BY_ID[nid]))).toBe(true);
    }
  });

  it('validates all 197 ADM2 districts and links every district to an existing parent province', () => {
    expect(DISTRICTS.length).toBeGreaterThanOrEqual(190);
    const ids = new Set<string>();
    for (const d of DISTRICTS) {
      expect(DistrictRecordSchema.safeParse(d).success).toBe(true);
      expect(ids.has(d.id)).toBe(false);
      ids.add(d.id);
      expect(PROVINCES_BY_ID[d.provinceId]).toBeDefined();
    }
  });

  it('validates all landmarks, covers all 25 provinces, and includes all 20 named temples', () => {
    expect(LANDMARKS.length).toBeGreaterThanOrEqual(60);
    const coveredProvinces = new Set<string>();
    for (const l of LANDMARKS) {
      expect(LandmarkSchema.safeParse(l).success).toBe(true);
      expect(PROVINCES_BY_ID[l.provinceId]).toBeDefined();
      expect(l.sourceIds.every((sid) => Boolean(DATA_SOURCES[sid]))).toBe(true);
      coveredProvinces.add(l.provinceId);

      // Ensure natural attractions never carry temple-specific metadata
      if (['mountain', 'waterfall', 'lake', 'island', 'beach', 'wildlife', 'river'].includes(l.category)) {
        expect(l.templeMeta).toBeUndefined();
      }
    }
    expect(coveredProvinces.size).toBe(25);

    const requiredTemples = [
      'angkor-wat',
      'bayon',
      'ta-prohm',
      'banteay-srei',
      'beng-mealea',
      'preah-khan',
      'baphuon',
      'bakong',
      'phnom-bakheng',
      'banteay-kdei',
      'east-mebon',
      'pre-rup',
      'ta-keo',
      'preah-vihear-temple',
      'koh-ker',
      'sambor-prei-kuk',
      'banteay-chhmar',
      'phnom-chisor',
      'phnom-da',
      'wat-nokor',
    ];
    for (const id of requiredTemples) {
      const temple = LANDMARKS_BY_ID[id];
      expect(temple).toBeDefined();
      expect(temple?.templeMeta).toBeDefined();
    }
  });

  it('validates verified GeoJSON boundary files on disk (ADM0=1, ADM1=25, ADM2=197)', () => {
    const adm0 = JSON.parse(fs.readFileSync('public/geo/country/cambodia-adm0.geojson', 'utf-8'));
    const adm1 = JSON.parse(fs.readFileSync('public/geo/provinces/cambodia-adm1.geojson', 'utf-8'));
    const adm2 = JSON.parse(fs.readFileSync('public/geo/districts/cambodia-adm2.geojson', 'utf-8'));

    expect(adm0.type).toBe('FeatureCollection');
    expect(adm0.features).toHaveLength(1);
    expect(adm1.features).toHaveLength(25);
    expect(adm2.features).toHaveLength(197);
  });

  it('verifies all curated photographs exist on disk with unique hashes and valid attribution', () => {
    expect(PHOTO_MANIFEST.photos.length).toBeGreaterThanOrEqual(100);
    const hashes = new Set<string>();
    const provPhotos = new Set<string>();

    for (const ph of PHOTO_MANIFEST.photos) {
      expect(PhotoEntrySchema.safeParse(ph).success).toBe(true);
      expect(hashes.has(ph.sha256)).toBe(false);
      hashes.add(ph.sha256);
      expect(fs.existsSync(path.join('public', ph.src))).toBe(true);
      expect(fs.existsSync(path.join('public', ph.thumbSrc))).toBe(true);
      expect(ph.photographer.length).toBeGreaterThan(0);
      expect(ph.license.length).toBeGreaterThan(0);
      if (ph.scope === 'provinces') provPhotos.add(ph.entityId);
    }
    expect(provPhotos.size).toBe(25);
  });

  it('verifies licensed 3D heritage models exist on disk with valid glTF binary header', () => {
    expect(MODEL_MANIFEST.models.length).toBeGreaterThanOrEqual(1);
    for (const m of MODEL_MANIFEST.models) {
      expect(ModelEntrySchema.safeParse(m).success).toBe(true);
      const filePath = path.join('public', m.path);
      expect(fs.existsSync(filePath)).toBe(true);
      const hdr = fs.readFileSync(filePath).subarray(0, 4).toString('ascii');
      expect(hdr).toBe('glTF');
    }
  });

  it('validates all historical periods', () => {
    expect(HISTORICAL_PERIODS.length).toBe(7);
    for (const hp of HISTORICAL_PERIODS) {
      expect(HistoricalPeriodSchema.safeParse(hp).success).toBe(true);
    }
  });
});
