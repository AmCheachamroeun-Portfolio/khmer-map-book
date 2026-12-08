import districtsRaw from '@/data/generated/districts.json';
import type { DistrictRecord } from '@/schemas/atlas.schema';

export const DISTRICTS: DistrictRecord[] = districtsRaw as DistrictRecord[];

export const DISTRICTS_BY_ID: Record<string, DistrictRecord> = Object.fromEntries(
  DISTRICTS.map((d) => [d.id, d]),
);

export function getDistrictById(id: string): DistrictRecord | undefined {
  return DISTRICTS_BY_ID[id];
}

export function getDistrictsByProvince(provinceId: string): DistrictRecord[] {
  return DISTRICTS.filter((d) => d.provinceId === provinceId);
}
