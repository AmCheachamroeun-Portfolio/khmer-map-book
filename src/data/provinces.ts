import { PROVINCES_PART_1 } from '@/data/provinces-part1';
import { PROVINCES_PART_2 } from '@/data/provinces-part2';
import type { ProvinceProfile, ProvinceRegion } from '@/schemas/atlas.schema';

export const PROVINCES: ProvinceProfile[] = [...PROVINCES_PART_1, ...PROVINCES_PART_2].sort((a, b) =>
  a.name.en.localeCompare(b.name.en),
);

export const PROVINCES_BY_ID: Record<string, ProvinceProfile> = Object.fromEntries(
  PROVINCES.map((p) => [p.id, p]),
);

export function getProvinceById(id: string): ProvinceProfile | undefined {
  return PROVINCES_BY_ID[id];
}

export const NATIONAL_STATS = {
  provinceCount: PROVINCES.length,
  totalPopulation2024: PROVINCES.reduce((sum, p) => sum + p.population.total, 0),
  totalPopulation2019: PROVINCES.reduce((sum, p) => sum + p.population.census2019, 0),
  totalLandAreaKm2: PROVINCES.reduce((sum, p) => sum + p.areaKm2, 0),
  totalDistricts: PROVINCES.reduce((sum, p) => sum + p.districtCount, 0),
  averageDensity2024: +(
    PROVINCES.reduce((sum, p) => sum + p.population.total, 0) /
    PROVINCES.reduce((sum, p) => sum + p.areaKm2, 0)
  ).toFixed(1),
};

export const REGION_LABELS: Record<ProvinceRegion, { en: string; km: string }> = {
  plains: { en: 'Central & Mekong Plains', km: 'តំបន់វាលទំនាបកណ្តាល និងមេគង្គ' },
  'tonle-sap': { en: 'Tonle Sap Basin', km: 'តំបន់អាងទន្លេសាប' },
  coastal: { en: 'Coastal & Gulf Islands', km: 'តំបន់ឆ្នេរសមុទ្រ និងកោះ' },
  'plateau-mountain': { en: 'Plateau & Mountains', km: 'តំបន់ខ្ពង់រាប និងភ្នំ' },
};
