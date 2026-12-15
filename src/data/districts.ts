import districtsRaw from '@/data/generated/districts.json';
import {
  AUTHORITATIVE_PROVINCES,
  DISTRICT_KHMER_NAMES,
  formatFullAdminNameKm,
  POST_2014_ADMIN_UNITS,
} from '@/data/geographic-names';
import type { DistrictRecord } from '@/schemas/atlas.schema';

type RawDistrict = Omit<
  DistrictRecord,
  'nameKm' | 'fullAdminNameKm' | 'boundaryStatus' | 'altSpellings'
>;

/**
 * 197 ADM2 districts/municipalities/khans backed by verified geoBoundaries (2014) polygons,
 * enriched with authoritative Khmer names and corrected administrative classifications
 * from the central geographic naming registry.
 */
export const DISTRICTS: DistrictRecord[] = (districtsRaw as RawDistrict[]).map((d) => {
  const override = DISTRICT_KHMER_NAMES[d.id];
  const authProv = AUTHORITATIVE_PROVINCES[d.provinceId];
  const adminType = override?.adminType ?? d.adminType;
  const nameKm = override?.nameKm ?? d.nameEn;
  return {
    ...d,
    adminType,
    nameKm,
    fullAdminNameKm: formatFullAdminNameKm(nameKm, adminType),
    provinceNameEn: authProv?.nameEn ?? d.provinceNameEn,
    provinceNameKm: authProv?.nameKm ?? d.provinceNameKm,
    altSpellings: override?.altSpellings,
    boundaryStatus: 'verified-2014-polygon',
  };
});

/**
 * 13 post-2014 officially established ADM2 units (11 included in the Oct 2023 Cambodia Gazetteer
 * bringing the total from 197 -> 208, plus Run Ta Aek Techo Sen and Kampong Soam in 2024 -> 210).
 * No polygon geometries are fabricated; each references its parent 2014 polygon(s).
 */
export const POST_2014_DISTRICT_RECORDS: DistrictRecord[] = POST_2014_ADMIN_UNITS.map((u) => {
  const authProv = AUTHORITATIVE_PROVINCES[u.provinceId];
  const [lng, lat] = u.approximateCenter;
  return {
    id: u.id,
    nameEn: u.nameEn,
    nameKm: u.nameKm,
    fullAdminNameKm: formatFullAdminNameKm(u.nameKm, u.adminType),
    provinceId: u.provinceId,
    provinceNameEn: authProv?.nameEn ?? u.provinceId,
    provinceNameKm: authProv?.nameKm ?? u.provinceId,
    adminType: u.adminType,
    centroid: u.approximateCenter,
    bbox: [lng - 0.08, lat - 0.06, lng + 0.08, lat + 0.06],
    shapeId: `post-2014:${u.id}`,
    boundaryStatus: 'post-2014-no-polygon',
    establishedYear: u.establishedYear,
    subDecreeNote: u.subDecreeNote,
    subDecreeNoteKm: u.subDecreeNoteKm,
    splitFromDistrictIds: u.splitFromDistrictIds,
  };
});

/**
 * Complete official ADM2 inventory (210 after the August 2024 sub-decree; 208 in Oct 2023 Gazetteer).
 * Distinguishes polygon-backed 2014 records from post-2014 administrative additions.
 */
export const ALL_OFFICIAL_DISTRICTS: DistrictRecord[] = [
  ...DISTRICTS,
  ...POST_2014_DISTRICT_RECORDS,
].sort((a, b) => a.provinceId.localeCompare(b.provinceId) || a.nameEn.localeCompare(b.nameEn));

export const DISTRICTS_BY_ID: Record<string, DistrictRecord> = Object.fromEntries(
  ALL_OFFICIAL_DISTRICTS.map((d) => [d.id, d]),
);

export function getDistrictById(id: string): DistrictRecord | undefined {
  return DISTRICTS_BY_ID[id];
}

export function getDistrictsByProvince(provinceId: string): DistrictRecord[] {
  return ALL_OFFICIAL_DISTRICTS.filter((d) => d.provinceId === provinceId);
}

export function getPolygonDistrictsByProvince(provinceId: string): DistrictRecord[] {
  return DISTRICTS.filter((d) => d.provinceId === provinceId);
}
