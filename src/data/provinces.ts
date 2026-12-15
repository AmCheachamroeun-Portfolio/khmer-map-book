import {
  ADMIN_DATASET_METADATA,
  AUTHORITATIVE_PROVINCES,
} from '@/data/geographic-names';
import { PROVINCES_PART_1 } from '@/data/provinces-part1';
import { PROVINCES_PART_2 } from '@/data/provinces-part2';
import type { ProvinceProfile, ProvinceRegion } from '@/schemas/atlas.schema';

// Sync every provincial profile with the central authoritative geographic naming registry
// so official Khmer spellings (e.g., កណ្ដាល, ត្បូងឃ្មុំ, រាជធានីភ្នំពេញ) propagate everywhere.
export const PROVINCES: ProvinceProfile[] = [...PROVINCES_PART_1, ...PROVINCES_PART_2]
  .map((p) => {
    const auth = AUTHORITATIVE_PROVINCES[p.id];
    if (!auth) return p;
    return {
      ...p,
      isoCode: auth.isoCode,
      districtCount: auth.gazetteer2024DistrictCount,
      name: {
        en: auth.nameEn,
        // Keep short geographic name for display & full admin title via AUTHORITATIVE_PROVINCES
        km: auth.id === 'phnom-penh' ? 'ភ្នំពេញ' : auth.nameKm,
      },
      capital: {
        en: auth.capitalEn,
        km: auth.capitalKm,
      },
    };
  })
  .sort((a, b) => a.name.en.localeCompare(b.name.en));

export const PROVINCES_BY_ID: Record<string, ProvinceProfile> = Object.fromEntries(
  PROVINCES.map((p) => [p.id, p]),
);

export function getProvinceById(id: string): ProvinceProfile | undefined {
  return PROVINCES_BY_ID[id];
}

export function getAuthoritativeProvinceName(id: string) {
  return AUTHORITATIVE_PROVINCES[id];
}

export const NATIONAL_STATS = {
  provinceCount: PROVINCES.length,
  totalPopulation2024: PROVINCES.reduce((sum, p) => sum + p.population.total, 0),
  totalPopulation2019: PROVINCES.reduce((sum, p) => sum + p.population.census2019, 0),
  totalLandAreaKm2: PROVINCES.reduce((sum, p) => sum + p.areaKm2, 0),
  totalDistricts: ADMIN_DATASET_METADATA.gazetteer2024DistrictCount, // 210 after August 2024
  totalDistricts2024: ADMIN_DATASET_METADATA.gazetteer2024DistrictCount, // 210 after August 2024
  totalDistrictPolygons2014: ADMIN_DATASET_METADATA.geoBoundaries2014PolygonCount, // 197 (2014 geoBoundaries)
  totalCommunes2023: ADMIN_DATASET_METADATA.gazetteer2023CommuneCount, // 1,652
  totalVillages2023: ADMIN_DATASET_METADATA.gazetteer2023VillageCount, // 14,595
  averageDensity2024: +(
    PROVINCES.reduce((sum, p) => sum + p.population.total, 0) /
    PROVINCES.reduce((sum, p) => sum + p.areaKm2, 0)
  ).toFixed(1),
};

export const REGION_LABELS: Record<ProvinceRegion, { en: string; km: string }> = {
  plains: { en: 'Central & Mekong Plains', km: 'តំបន់វាលទំនាបកណ្ដាល និងមេគង្គ' },
  'tonle-sap': { en: 'Tonle Sap Basin', km: 'តំបន់អាងទន្លេសាប' },
  coastal: { en: 'Coastal & Gulf Islands', km: 'តំបន់ឆ្នេរសមុទ្រ និងកោះ' },
  'plateau-mountain': { en: 'Plateau & Mountains', km: 'តំបន់ខ្ពង់រាប និងភ្នំ' },
};
