import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { TEMPLE_ARCHITECTURE_GUIDES } from '@/data/architecture-guides';
import {
  CURATED_COLLECTIONS,
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
} from '@/data/discover-glossary-quiz';
import { ALL_OFFICIAL_DISTRICTS, DISTRICTS, POST_2014_DISTRICT_RECORDS } from '@/data/districts';
import { AUTHORITATIVE_PROVINCES } from '@/data/geographic-names';
import { HISTORICAL_FIGURES } from '@/data/historical-figures';
import { ANCIENT_CAPITALS } from '@/data/ancient-capitals';
import { CULTURAL_ARTICLES, UNESCO_HERITAGE_ENTRIES } from '@/data/culture-and-unesco';
import { PHYSICAL_FEATURES } from '@/data/physical-geography';
import { HISTORICAL_COMPARISONS, HISTORICAL_MEDIA } from '@/data/historical-comparisons';
import { HISTORICAL_PERIODS } from '@/data/historical-periods';
import { LANDMARKS, LANDMARKS_BY_ID } from '@/data/landmarks';
import { MODEL_MANIFEST, PANORAMA_MANIFEST, PHOTO_MANIFEST } from '@/data/media';
import { MUSEUM_ARTIFACTS, MUSEUM_MEDIA } from '@/data/museum-artifacts';
import { PROVINCES, PROVINCES_BY_ID } from '@/data/provinces';
import { DATA_SOURCES } from '@/data/sources';
import { STORY_MAPS } from '@/data/stories';
import { GUIDED_TOURS } from '@/data/tours';
import {
  DistrictRecordSchema,
  HistoricalPeriodSchema,
  LandmarkSchema,
  ModelEntrySchema,
  PhotoEntrySchema,
  ProvinceProfileSchema,
} from '@/schemas/atlas.schema';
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
} from '@/schemas/experiences.schema';
import { lookupCloudinaryAsset, resolveImageUrl } from '@/services/mediaResolver';
import { parseAtlasBackup } from '@/services/storage';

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

  it('validates all 95 landmarks, covers all 25 provinces, and includes 37+ detailed temples/archaeological sites', () => {
    expect(LANDMARKS.length).toBeGreaterThanOrEqual(95);
    const temples = LANDMARKS.filter((l) => Boolean(l.templeMeta));
    expect(temples.length).toBeGreaterThanOrEqual(37);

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

  it('verifies all 173 curated photographs are mapped in the verified Cloudinary runtime map with unique hashes and valid attribution', () => {
    expect(PHOTO_MANIFEST.photos.length).toBeGreaterThanOrEqual(170);
    const hashes = new Set<string>();
    const provPhotos = new Set<string>();

    for (const ph of PHOTO_MANIFEST.photos) {
      expect(PhotoEntrySchema.safeParse(ph).success).toBe(true);
      expect(hashes.has(ph.sha256)).toBe(false);
      hashes.add(ph.sha256);
      const canonical = lookupCloudinaryAsset(ph.src);
      const thumb = lookupCloudinaryAsset(ph.thumbSrc);
      expect(canonical, `Missing Cloudinary mapping for ${ph.src}`).not.toBeNull();
      expect(thumb, `Missing Cloudinary thumbnail mapping for ${ph.thumbSrc}`).not.toBeNull();
      expect(thumb?.canonicalPath).toBe(canonical?.canonicalPath);
      expect(resolveImageUrl(ph.src)).toMatch(/^https:\/\/res\.cloudinary\.com\/df3cyznc\/image\/upload\//);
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

  it('validates Story Maps, Guided Tours, Architecture Guides, Museum Artifacts, Historical Comparisons, Panoramas, Glossary & Quiz', () => {
    expect(STORY_MAPS.length).toBeGreaterThanOrEqual(5);
    for (const s of STORY_MAPS) expect(StoryMapSchema.safeParse(s).success).toBe(true);

    expect(GUIDED_TOURS.length).toBeGreaterThanOrEqual(4);
    for (const t of GUIDED_TOURS) expect(GuidedTourSchema.safeParse(t).success).toBe(true);

    expect(Object.keys(TEMPLE_ARCHITECTURE_GUIDES).length).toBeGreaterThanOrEqual(4);
    for (const g of Object.values(TEMPLE_ARCHITECTURE_GUIDES)) {
      expect(TempleArchitectureGuideSchema.safeParse(g).success).toBe(true);
    }

    expect(MUSEUM_ARTIFACTS.length).toBeGreaterThanOrEqual(9);
    for (const art of MUSEUM_ARTIFACTS) {
      expect(MuseumArtifactSchema.safeParse(art).success).toBe(true);
      if (art.mediaKey) {
        const media = MUSEUM_MEDIA[art.mediaKey];
        expect(media).toBeDefined();
        expect(lookupCloudinaryAsset(media.src)).not.toBeNull();
        expect(lookupCloudinaryAsset(media.thumbSrc)).not.toBeNull();
      }
    }

    expect(HISTORICAL_COMPARISONS.length).toBeGreaterThanOrEqual(3);
    for (const cmp of HISTORICAL_COMPARISONS) {
      expect(HistoricalComparisonSchema.safeParse(cmp).success).toBe(true);
      const media = HISTORICAL_MEDIA[cmp.thenMediaKey];
      expect(media).toBeDefined();
      expect(lookupCloudinaryAsset(media.src)).not.toBeNull();
      expect(lookupCloudinaryAsset(media.thumbSrc)).not.toBeNull();
    }

    expect(PANORAMA_MANIFEST.panoramas.length).toBeGreaterThanOrEqual(1);
    for (const pano of PANORAMA_MANIFEST.panoramas) {
      expect(PanoramaEntrySchema.safeParse(pano).success).toBe(true);
      if (pano.faces) {
        for (const facePath of Object.values(pano.faces)) {
          const face = lookupCloudinaryAsset(facePath);
          expect(face).not.toBeNull();
          expect(face?.entry.w).toBe(1024);
          expect(face?.entry.h).toBe(1024);
        }
      }
    }

    expect(CURATED_COLLECTIONS.length).toBeGreaterThanOrEqual(6);
    for (const col of CURATED_COLLECTIONS) {
      expect(CuratedCollectionSchema.safeParse(col).success).toBe(true);
    }

    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(14);
    for (const term of GLOSSARY_TERMS) {
      expect(GlossaryTermSchema.safeParse(term).success).toBe(true);
    }

    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(12);
    for (const q of QUIZ_QUESTIONS) {
      expect(QuizQuestionSchema.safeParse(q).success).toBe(true);
    }
  });

  it('validates portable v1 JSON backup parser with valid and invalid payloads', () => {
    const valid = parseAtlasBackup(
      JSON.stringify({
        app: 'khmer-map-book',
        schemaVersion: 1,
        exportedAt: '2026-12-08T00:00:00.000Z',
        favoriteProvinces: ['siem-reap'],
        favoriteLandmarks: ['angkor-wat'],
        collections: [],
        savedPlans: [],
      }),
    );
    expect(valid.ok).toBe(true);

    const invalidJson = parseAtlasBackup('{bad');
    expect(invalidJson.ok).toBe(false);

    const wrongSchema = parseAtlasBackup(JSON.stringify({ app: 'other-app', schemaVersion: 99 }));
    expect(wrongSchema.ok).toBe(false);
  });

  it('verifies authoritative Khmer spellings, Unicode NFC normalization, and 2023/2024 ADM2 reconciliation', () => {
    expect(AUTHORITATIVE_PROVINCES['tboung-khmum']?.nameKm).toBe('ត្បូងឃ្មុំ');
    expect(AUTHORITATIVE_PROVINCES['tboung-khmum']?.fullAdminNameKm).toBe('ខេត្តត្បូងឃ្មុំ');
    expect(AUTHORITATIVE_PROVINCES['kandal']?.nameKm).toBe('កណ្ដាល');
    expect(AUTHORITATIVE_PROVINCES['phnom-penh']?.fullAdminNameKm).toBe('រាជធានីភ្នំពេញ');

    for (const auth of Object.values(AUTHORITATIVE_PROVINCES)) {
      expect(auth.nameKm).toBe(auth.nameKm.normalize('NFC'));
      expect(auth.fullAdminNameKm).toBe(auth.fullAdminNameKm.normalize('NFC'));
    }

    // 197 (2014 polygons) + 13 post-2014 = 210 (208 in Oct 2023 Gazetteer)
    expect(DISTRICTS).toHaveLength(197);
    expect(POST_2014_DISTRICT_RECORDS).toHaveLength(13);
    expect(ALL_OFFICIAL_DISTRICTS).toHaveLength(210);
    expect(POST_2014_DISTRICT_RECORDS.find((district) => district.id === 'preah-sihanouk--kampong-soam')).toMatchObject({
      boundaryStatus: 'post-2014-no-polygon',
      splitFromDistrictIds: ['preah-sihanouk--prey-nob'],
    });
    expect(ALL_OFFICIAL_DISTRICTS.every((d) => Boolean(d.nameKm && d.nameKm !== d.nameEn))).toBe(true);

    expect(PHYSICAL_FEATURES.length).toBeGreaterThanOrEqual(20);
    expect(HISTORICAL_FIGURES.length).toBeGreaterThanOrEqual(15);
    expect(ANCIENT_CAPITALS.length).toBeGreaterThanOrEqual(10);
    expect(CULTURAL_ARTICLES.length).toBeGreaterThanOrEqual(10);
    expect(UNESCO_HERITAGE_ENTRIES.filter((u) => u.recognitionType === 'world-heritage')).toHaveLength(5);
  });
});
