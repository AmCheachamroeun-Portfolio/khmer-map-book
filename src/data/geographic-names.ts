/**
 * Central Authoritative Geographic Naming Registry for Cambodia
 *
 * Sources:
 * - Ministry of Land Management, Urban Planning & Construction (MLMUPC) / NCDD Gazetteer of Cambodia (Oct 2023, 208 ADM2 units)
 * - Royal Government of Cambodia Sub-Decrees (2019–2024, including Jan 2024 Sub-Decree No. 07 creating Krong Run Ta Aek Techo Sen -> 209 ADM2 units)
 * - National Institute of Statistics (NIS) ISO 3166-2:KH & CIPS 2024 / Census 2019
 * - geoBoundaries ADM0 (2017), ADM1 (2017, 25 divisions), ADM2 (2014, 197 polygon geometries)
 *
 * IMPORTANT DATA DISTINCTION:
 * - Administrative Naming Dataset: 2023–2024 NCDD/MLMUPC Gazetteer (25 ADM1, 208 ADM2 in Oct 2023 and 210 after the 2024 sub-decrees, 1,652 ADM3, 14,595 ADM4 nationally).
 * - Boundary Geometry Dataset: geoBoundaries ADM1 (2017, 25 polygons) & ADM2 (2014, 197 polygons).
 * - Post-2014 newly established municipalities/districts/khans are documented honestly with their parent 2014 geometry
 *   reference and `boundaryStatus: 'post-2014-no-polygon'` rather than fabricating polygon boundaries.
 */

export type VerificationStatus =
  | 'verified'
  | 'partially-verified'
  | 'requires-native-review'
  | 'source-unavailable';

export type AdminLevel = 'ADM0' | 'ADM1' | 'ADM2' | 'ADM3' | 'ADM4';

export type AdminClassification =
  | 'country'
  | 'capital'
  | 'province'
  | 'district'
  | 'municipality'
  | 'khan'
  | 'commune'
  | 'sangkat'
  | 'village';

export interface AuthoritativeProvinceName {
  id: string;
  ncddCode: string; // Official 2-digit NCDD / NIS code (01–25)
  isoCode: string; // ISO 3166-2:KH (KH-1..KH-25)
  nameEn: string; // Official short display name
  nameKm: string; // Official short Khmer name (NFC verified)
  fullAdminNameEn: string; // Full administrative title in English
  fullAdminNameKm: string; // Full administrative title in Khmer (រាជធានី / ខេត្ត)
  capitalEn: string;
  capitalKm: string;
  altSpellings: string[]; // Alternative English Romanizations for search
  historicalNames?: string[];
  adminType: 'capital' | 'province';
  parentId: 'cambodia';
  gazetteer2023DistrictCount: number; // Official Oct 2023 Gazetteer ADM2 count (sums to 208)
  gazetteer2024DistrictCount: number; // Including Jan and Aug 2024 additions (sums to 210)
  geoBoundaries2014Count: number; // Verified 2014 ADM2 polygon count (sums to 197)
  datasetVersion: string;
  lastReviewed: string;
  verificationStatus: VerificationStatus;
  sourceIds: string[];
}

export const NATIONAL_ENTITY_NAME = {
  id: 'cambodia',
  ncddCode: '00',
  isoCode: 'KH',
  nameEn: 'Cambodia',
  nameKm: 'កម្ពុជា',
  fullAdminNameEn: 'Kingdom of Cambodia',
  fullAdminNameKm: 'ព្រះរាជាណាចក្រកម្ពុជា',
  altSpellings: ['Kampuchea', 'Kingdom of Cambodia', 'Cambodge'],
  adminType: 'country' as const,
  datasetVersion: 'NCDD-2023 / NIS-2024',
  lastReviewed: '2026-12-08',
  verificationStatus: 'verified' as VerificationStatus,
};

/**
 * Authoritative table of all 25 provincial-level divisions of Cambodia
 * (24 Provinces + Phnom Penh Capital).
 * All Khmer strings are Unicode NFC normalized and verified against
 * official Cambodian administrative spellings (including កណ្ដាល with U+178A and ត្បូងឃ្មុំ).
 */
export const AUTHORITATIVE_PROVINCES: Record<string, AuthoritativeProvinceName> = {
  'banteay-meanchey': {
    id: 'banteay-meanchey',
    ncddCode: '01',
    isoCode: 'KH-1',
    nameEn: 'Banteay Meanchey',
    nameKm: 'បន្ទាយមានជ័យ',
    fullAdminNameEn: 'Banteay Meanchey Province',
    fullAdminNameKm: 'ខេត្តបន្ទាយមានជ័យ',
    capitalEn: 'Serei Saophoan',
    capitalKm: 'សិរីសោភ័ណ',
    altSpellings: ['Banteay Mean Chey', 'Banteay Meanchay', 'Sisophon'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 9,
    gazetteer2024DistrictCount: 9,
    geoBoundaries2014Count: 9,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  battambang: {
    id: 'battambang',
    ncddCode: '02',
    isoCode: 'KH-2',
    nameEn: 'Battambang',
    nameKm: 'បាត់ដំបង',
    fullAdminNameEn: 'Battambang Province',
    fullAdminNameKm: 'ខេត្តបាត់ដំបង',
    capitalEn: 'Battambang',
    capitalKm: 'បាត់ដំបង',
    altSpellings: ['Batdambang', 'Bat Dambang', 'Battambong'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 14,
    gazetteer2024DistrictCount: 14,
    geoBoundaries2014Count: 14,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'kampong-cham': {
    id: 'kampong-cham',
    ncddCode: '03',
    isoCode: 'KH-3',
    nameEn: 'Kampong Cham',
    nameKm: 'កំពង់ចាម',
    fullAdminNameEn: 'Kampong Cham Province',
    fullAdminNameKm: 'ខេត្តកំពង់ចាម',
    capitalEn: 'Kampong Cham',
    capitalKm: 'កំពង់ចាម',
    altSpellings: ['Kompong Cham', 'Kampongcham'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 10,
    gazetteer2024DistrictCount: 10,
    geoBoundaries2014Count: 10,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'kampong-chhnang': {
    id: 'kampong-chhnang',
    ncddCode: '04',
    isoCode: 'KH-4',
    nameEn: 'Kampong Chhnang',
    nameKm: 'កំពង់ឆ្នាំង',
    fullAdminNameEn: 'Kampong Chhnang Province',
    fullAdminNameKm: 'ខេត្តកំពង់ឆ្នាំង',
    capitalEn: 'Kampong Chhnang',
    capitalKm: 'កំពង់ឆ្នាំង',
    altSpellings: ['Kompong Chhnang', 'Kampong Chnang'],
    historicalNames: ['Longvek (historic capital within province)'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 8,
    gazetteer2024DistrictCount: 8,
    geoBoundaries2014Count: 8,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'kampong-speu': {
    id: 'kampong-speu',
    ncddCode: '05',
    isoCode: 'KH-5',
    nameEn: 'Kampong Speu',
    nameKm: 'កំពង់ស្ពឺ',
    fullAdminNameEn: 'Kampong Speu Province',
    fullAdminNameKm: 'ខេត្តកំពង់ស្ពឺ',
    capitalEn: 'Chbar Mon',
    capitalKm: 'ច្បារមន',
    altSpellings: ['Kompong Speu', 'Kampong Spueu'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 9,
    gazetteer2024DistrictCount: 9,
    geoBoundaries2014Count: 8,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'kampong-thom': {
    id: 'kampong-thom',
    ncddCode: '06',
    isoCode: 'KH-6',
    nameEn: 'Kampong Thom',
    nameKm: 'កំពង់ធំ',
    fullAdminNameEn: 'Kampong Thom Province',
    fullAdminNameKm: 'ខេត្តកំពង់ធំ',
    capitalEn: 'Stueng Saen',
    capitalKm: 'ស្ទឹងសែន',
    altSpellings: ['Kompong Thom', 'Kampong Thum'],
    historicalNames: ['Ishanapura (Sambor Prei Kuk)'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 9,
    gazetteer2024DistrictCount: 9,
    geoBoundaries2014Count: 8,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  kampot: {
    id: 'kampot',
    ncddCode: '07',
    isoCode: 'KH-7',
    nameEn: 'Kampot',
    nameKm: 'កំពត',
    fullAdminNameEn: 'Kampot Province',
    fullAdminNameKm: 'ខេត្តកំពត',
    capitalEn: 'Kampot',
    capitalKm: 'កំពត',
    altSpellings: ['Kompot'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 9,
    gazetteer2024DistrictCount: 9,
    geoBoundaries2014Count: 8,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  kandal: {
    id: 'kandal',
    ncddCode: '08',
    isoCode: 'KH-8',
    nameEn: 'Kandal',
    nameKm: 'កណ្ដាល',
    fullAdminNameEn: 'Kandal Province',
    fullAdminNameKm: 'ខេត្តកណ្ដាល',
    capitalEn: 'Ta Khmau',
    capitalKm: 'តាខ្មៅ',
    altSpellings: ['Kandaal', 'កណ្តាល'],
    historicalNames: ['Oudong (historic capital at Ponhea Lueu)'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 13,
    gazetteer2024DistrictCount: 13,
    geoBoundaries2014Count: 11,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'koh-kong': {
    id: 'koh-kong',
    ncddCode: '09',
    isoCode: 'KH-9',
    nameEn: 'Koh Kong',
    nameKm: 'កោះកុង',
    fullAdminNameEn: 'Koh Kong Province',
    fullAdminNameKm: 'ខេត្តកោះកុង',
    capitalEn: 'Khemara Phoumin',
    capitalKm: 'ខេមរភូមិន្ទ',
    altSpellings: ['Kaoh Kong', 'Kohkong'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 7,
    gazetteer2024DistrictCount: 7,
    geoBoundaries2014Count: 7,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  kratie: {
    id: 'kratie',
    ncddCode: '10',
    isoCode: 'KH-10',
    nameEn: 'Kratie',
    nameKm: 'ក្រចេះ',
    fullAdminNameEn: 'Kratie Province',
    fullAdminNameKm: 'ខេត្តក្រចេះ',
    capitalEn: 'Kracheh',
    capitalKm: 'ក្រចេះ',
    altSpellings: ['Kracheh', 'Kratié', 'Kroches'],
    historicalNames: ['Sambhupura (Sambour)'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 7,
    gazetteer2024DistrictCount: 7,
    geoBoundaries2014Count: 6,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  mondulkiri: {
    id: 'mondulkiri',
    ncddCode: '11',
    isoCode: 'KH-11',
    nameEn: 'Mondulkiri',
    nameKm: 'មណ្ឌលគិរី',
    fullAdminNameEn: 'Mondulkiri Province',
    fullAdminNameKm: 'ខេត្តមណ្ឌលគិរី',
    capitalEn: 'Saen Monourom',
    capitalKm: 'សែនមនោរម្យ',
    altSpellings: ['Mondol Kiri', 'Mondul Kiri'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 5,
    gazetteer2024DistrictCount: 5,
    geoBoundaries2014Count: 5,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'phnom-penh': {
    id: 'phnom-penh',
    ncddCode: '12',
    isoCode: 'KH-12',
    nameEn: 'Phnom Penh',
    nameKm: 'រាជធានីភ្នំពេញ',
    fullAdminNameEn: 'Phnom Penh Capital',
    fullAdminNameKm: 'រាជធានីភ្នំពេញ',
    capitalEn: 'Phnom Penh',
    capitalKm: 'ភ្នំពេញ',
    altSpellings: ['Phnum Penh', 'ភ្នំពេញ', 'Chaktomuk', 'Krong Chaktomuk'],
    historicalNames: ['Krong Chaktomuk (ក្រុងចតុមុខ)'],
    adminType: 'capital',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 14,
    gazetteer2024DistrictCount: 14,
    geoBoundaries2014Count: 12,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'preah-vihear': {
    id: 'preah-vihear',
    ncddCode: '13',
    isoCode: 'KH-13',
    nameEn: 'Preah Vihear',
    nameKm: 'ព្រះវិហារ',
    fullAdminNameEn: 'Preah Vihear Province',
    fullAdminNameKm: 'ខេត្តព្រះវិហារ',
    capitalEn: 'Preah Vihear',
    capitalKm: 'ព្រះវិហារ',
    altSpellings: ['Preah Vihea', 'Tbeng Meanchey'],
    historicalNames: ['Lingapura / Chok Gargyar (Koh Ker)'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 8,
    gazetteer2024DistrictCount: 8,
    geoBoundaries2014Count: 8,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'prey-veng': {
    id: 'prey-veng',
    ncddCode: '14',
    isoCode: 'KH-14',
    nameEn: 'Prey Veng',
    nameKm: 'ព្រៃវែង',
    fullAdminNameEn: 'Prey Veng Province',
    fullAdminNameKm: 'ខេត្តព្រៃវែង',
    capitalEn: 'Prey Veng',
    capitalKm: 'ព្រៃវែង',
    altSpellings: ['Prey Veaeng', 'Preyveng'],
    historicalNames: ['Vyadhapura (Ba Phnom, proposed by some scholars)'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 13,
    gazetteer2024DistrictCount: 13,
    geoBoundaries2014Count: 13,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  pursat: {
    id: 'pursat',
    ncddCode: '15',
    isoCode: 'KH-15',
    nameEn: 'Pursat',
    nameKm: 'ពោធិ៍សាត់',
    fullAdminNameEn: 'Pursat Province',
    fullAdminNameKm: 'ខេត្តពោធិ៍សាត់',
    capitalEn: 'Pursat',
    capitalKm: 'ពោធិ៍សាត់',
    altSpellings: ['Pouthi Sat', 'Pouthisat'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 7,
    gazetteer2024DistrictCount: 7,
    geoBoundaries2014Count: 6,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  ratanakiri: {
    id: 'ratanakiri',
    ncddCode: '16',
    isoCode: 'KH-16',
    nameEn: 'Ratanakiri',
    nameKm: 'រតនគិរី',
    fullAdminNameEn: 'Ratanakiri Province',
    fullAdminNameKm: 'ខេត្តរតនគិរី',
    capitalEn: 'Ban Lung',
    capitalKm: 'បានលុង',
    altSpellings: ['Ratanak Kiri', 'Rotanak Kiri', 'Rattanakiri'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 9,
    gazetteer2024DistrictCount: 9,
    geoBoundaries2014Count: 9,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'siem-reap': {
    id: 'siem-reap',
    ncddCode: '17',
    isoCode: 'KH-17',
    nameEn: 'Siem Reap',
    nameKm: 'សៀមរាប',
    fullAdminNameEn: 'Siem Reap Province',
    fullAdminNameKm: 'ខេត្តសៀមរាប',
    capitalEn: 'Siem Reap',
    capitalKm: 'សៀមរាប',
    altSpellings: ['Siemreab', 'Siem Reab', 'Angkor'],
    historicalNames: ['Yasodharapura', 'Hariharalaya', 'Mahendraparvata', 'Angkor Thom'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 12,
    gazetteer2024DistrictCount: 13,
    geoBoundaries2014Count: 12,
    datasetVersion: 'NCDD-2023 / Sub-Decree 2024',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'preah-sihanouk': {
    id: 'preah-sihanouk',
    ncddCode: '18',
    isoCode: 'KH-18',
    nameEn: 'Preah Sihanouk',
    nameKm: 'ព្រះសីហនុ',
    fullAdminNameEn: 'Preah Sihanouk Province',
    fullAdminNameKm: 'ខេត្តព្រះសីហនុ',
    capitalEn: 'Preah Sihanouk',
    capitalKm: 'ព្រះសីហនុ',
    altSpellings: ['Sihanoukville', 'Kampong Som', 'Kompong Som'],
    historicalNames: ['Kampong Som (កំពង់សោម)'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 5,
    gazetteer2024DistrictCount: 6,
    geoBoundaries2014Count: 4,
    datasetVersion: 'NCDD-2024',
    lastReviewed: '2026-12-15',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-kampong-soam', 'ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'stung-treng': {
    id: 'stung-treng',
    ncddCode: '19',
    isoCode: 'KH-19',
    nameEn: 'Stung Treng',
    nameKm: 'ស្ទឹងត្រែង',
    fullAdminNameEn: 'Stung Treng Province',
    fullAdminNameKm: 'ខេត្តស្ទឹងត្រែង',
    capitalEn: 'Stung Treng',
    capitalKm: 'ស្ទឹងត្រែង',
    altSpellings: ['Stueng Traeng', 'Steung Treng'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 6,
    gazetteer2024DistrictCount: 6,
    geoBoundaries2014Count: 5,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'svay-rieng': {
    id: 'svay-rieng',
    ncddCode: '20',
    isoCode: 'KH-20',
    nameEn: 'Svay Rieng',
    nameKm: 'ស្វាយរៀង',
    fullAdminNameEn: 'Svay Rieng Province',
    fullAdminNameKm: 'ខេត្តស្វាយរៀង',
    capitalEn: 'Svay Rieng',
    capitalKm: 'ស្វាយរៀង',
    altSpellings: ['Svay Riang', 'Svayrieng'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 8,
    gazetteer2024DistrictCount: 8,
    geoBoundaries2014Count: 8,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  takeo: {
    id: 'takeo',
    ncddCode: '21',
    isoCode: 'KH-21',
    nameEn: 'Takeo',
    nameKm: 'តាកែវ',
    fullAdminNameEn: 'Takeo Province',
    fullAdminNameKm: 'ខេត្តតាកែវ',
    capitalEn: 'Doun Kaev',
    capitalKm: 'ដូនកែវ',
    altSpellings: ['Takéo', 'Takev', 'Ta Keo'],
    historicalNames: ['Angkor Borei (Funan political center)'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 10,
    gazetteer2024DistrictCount: 10,
    geoBoundaries2014Count: 10,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'oddar-meanchey': {
    id: 'oddar-meanchey',
    ncddCode: '22',
    isoCode: 'KH-22',
    nameEn: 'Oddar Meanchey',
    nameKm: 'ឧត្តរមានជ័យ',
    fullAdminNameEn: 'Oddar Meanchey Province',
    fullAdminNameKm: 'ខេត្តឧត្តរមានជ័យ',
    capitalEn: 'Samraong',
    capitalKm: 'សំរោង',
    altSpellings: ['Otdar Mean Chey', 'Oddar Mean Chey', 'Udar Meanchey'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 5,
    gazetteer2024DistrictCount: 5,
    geoBoundaries2014Count: 5,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  kep: {
    id: 'kep',
    ncddCode: '23',
    isoCode: 'KH-23',
    nameEn: 'Kep',
    nameKm: 'កែប',
    fullAdminNameEn: 'Kep Province',
    fullAdminNameKm: 'ខេត្តកែប',
    capitalEn: 'Kep',
    capitalKm: 'កែប',
    altSpellings: ['Kaeb', 'Kep-sur-Mer'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 2,
    gazetteer2024DistrictCount: 2,
    geoBoundaries2014Count: 2,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  pailin: {
    id: 'pailin',
    ncddCode: '24',
    isoCode: 'KH-24',
    nameEn: 'Pailin',
    nameKm: 'ប៉ៃលិន',
    fullAdminNameEn: 'Pailin Province',
    fullAdminNameKm: 'ខេត្តប៉ៃលិន',
    capitalEn: 'Pailin',
    capitalKm: 'ប៉ៃលិន',
    altSpellings: ['Paylin', 'Krong Pailin'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 2,
    gazetteer2024DistrictCount: 2,
    geoBoundaries2014Count: 2,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
  'tboung-khmum': {
    id: 'tboung-khmum',
    ncddCode: '25',
    isoCode: 'KH-25',
    nameEn: 'Tboung Khmum',
    nameKm: 'ត្បូងឃ្មុំ',
    fullAdminNameEn: 'Tboung Khmum Province',
    fullAdminNameKm: 'ខេត្តត្បូងឃ្មុំ',
    capitalEn: 'Suong',
    capitalKm: 'សួង',
    altSpellings: ['Tbong Khmum', 'Thbong Khmum', 'Tbuong Khmum'],
    adminType: 'province',
    parentId: 'cambodia',
    gazetteer2023DistrictCount: 7,
    gazetteer2024DistrictCount: 7,
    geoBoundaries2014Count: 7,
    datasetVersion: 'NCDD-2023',
    lastReviewed: '2026-12-08',
    verificationStatus: 'verified',
    sourceIds: ['ncdd-gazetteer-2023', 'nis-cips-2024', 'geoboundaries-khm'],
  },
};

export interface DistrictNameOverride {
  nameKm: string;
  adminType?: 'district' | 'municipality' | 'khan';
  altSpellings?: string[];
}

/**
 * Authoritative Khmer names and corrected administrative classifications
 * for all 197 ADM2 units present in geoBoundaries (2014).
 * Corrects raw geoBoundaries classifications where official Krong (municipalities)
 * were mislabeled as "district" (e.g., Paoy Paet, Stueng Saen, Kaeb, Khemara Phoumin,
 * Kracheh, Saen Monourom, Preah Sihanouk, Ban Lung, Stueng Traeng, Bavet).
 */
export const DISTRICT_KHMER_NAMES: Record<string, DistrictNameOverride> = {
  // Banteay Meanchey (9)
  'banteay-meanchey--malai': { nameKm: 'ម៉ាឡៃ' },
  'banteay-meanchey--mongkol-borei': { nameKm: 'មង្គលបូរី' },
  'banteay-meanchey--ou-chrov': { nameKm: 'អូរជ្រៅ' },
  'banteay-meanchey--paoy-paet': { nameKm: 'ប៉ោយប៉ែត', adminType: 'municipality', altSpellings: ['Poipet'] },
  'banteay-meanchey--phnum-srok': { nameKm: 'ភ្នំស្រុក' },
  'banteay-meanchey--preah-netr-preah': { nameKm: 'ព្រះនេត្រព្រះ' },
  'banteay-meanchey--serei-saophoan': { nameKm: 'សិរីសោភ័ណ', adminType: 'municipality', altSpellings: ['Sisophon'] },
  'banteay-meanchey--svay-chek': { nameKm: 'ស្វាយចេក' },
  'banteay-meanchey--thma-puok': { nameKm: 'ថ្មពួក' },

  // Battambang (14)
  'battambang--aek-phnum': { nameKm: 'ឯកភ្នំ', altSpellings: ['Ek Phnom'] },
  'battambang--banan': { nameKm: 'បាណន់' },
  'battambang--battambang': { nameKm: 'បាត់ដំបង', adminType: 'municipality' },
  'battambang--bavel': { nameKm: 'បវេល' },
  'battambang--kamrieng': { nameKm: 'កំរៀង' },
  'battambang--koas-krala': { nameKm: 'គាស់ក្រឡ' },
  'battambang--moung-ruessei': { nameKm: 'មោងឫស្សី' },
  'battambang--phnum-proek': { nameKm: 'ភ្នំព្រឹក' },
  'battambang--rotonak-mondol': { nameKm: 'រតនមណ្ឌល' },
  'battambang--rukh-kiri': { nameKm: 'រុក្ខគិរី' },
  'battambang--samlout': { nameKm: 'សំឡូត' },
  'battambang--sampov-lun': { nameKm: 'សំពៅលូន' },
  'battambang--sangkae': { nameKm: 'សង្កែ' },
  'battambang--thma-koul': { nameKm: 'ថ្មគោល' },

  // Kampong Cham (10)
  'kampong-cham--batheay': { nameKm: 'បាធាយ' },
  'kampong-cham--chamkar-leu': { nameKm: 'ចំការលើ' },
  'kampong-cham--cheung-prey': { nameKm: 'ជើងព្រៃ' },
  'kampong-cham--kampong-cham': { nameKm: 'កំពង់ចាម', adminType: 'municipality' },
  'kampong-cham--kampong-siem': { nameKm: 'កំពង់សៀម' },
  'kampong-cham--kang-meas': { nameKm: 'កងមាស' },
  'kampong-cham--kaoh-soutin': { nameKm: 'កោះសូទិន' },
  'kampong-cham--prey-chhor': { nameKm: 'ព្រៃឈរ' },
  'kampong-cham--srei-santhor': { nameKm: 'ស្រីសន្ធរ' },
  'kampong-cham--stueng-trang': { nameKm: 'ស្ទឹងត្រង់' },

  // Kampong Chhnang (8)
  'kampong-chhnang--baribour': { nameKm: 'បរិបូណ៌' },
  'kampong-chhnang--chol-kiri': { nameKm: 'ជលគិរី' },
  'kampong-chhnang--kampong-chhnang': { nameKm: 'កំពង់ឆ្នាំង', adminType: 'municipality' },
  'kampong-chhnang--kampong-leaeng': { nameKm: 'កំពង់លែង' },
  'kampong-chhnang--kampong-tralach': { nameKm: 'កំពង់ត្រឡាច' },
  'kampong-chhnang--rolea-b-ier': { nameKm: 'រលាប្អៀរ' },
  'kampong-chhnang--sameakki-mean-chey': { nameKm: 'សាមគ្គីមានជ័យ' },
  'kampong-chhnang--tuek-phos': { nameKm: 'ទឹកផុស' },

  // Kampong Speu (8 in 2014; Odongk reorganized Dec 2022)
  'kampong-speu--aoral': { nameKm: 'ឱរ៉ាល់' },
  'kampong-speu--basedth': { nameKm: 'បសេដ្ឋ' },
  'kampong-speu--chbar-mon': { nameKm: 'ច្បារមន', adminType: 'municipality' },
  'kampong-speu--kong-pisei': { nameKm: 'គងពិសី' },
  'kampong-speu--odongk': { nameKm: 'ឧដុង្គ', altSpellings: ['Oudong'] },
  'kampong-speu--phnum-sruoch': { nameKm: 'ភ្នំស្រួច' },
  'kampong-speu--samraong-tong': { nameKm: 'សំរោងទង' },
  'kampong-speu--thpong': { nameKm: 'ថ្ពង' },

  // Kampong Thom (8 in 2014; +1 Taing Kouk in 2019)
  'kampong-thom--baray': { nameKm: 'បារាយណ៍' },
  'kampong-thom--kampong-svay': { nameKm: 'កំពង់ស្វាយ' },
  'kampong-thom--prasat-ballangk': { nameKm: 'ប្រាសាទបល្ល័ង្ក' },
  'kampong-thom--prasat-sambour': { nameKm: 'ប្រាសាទសំបូរ' },
  'kampong-thom--sandan': { nameKm: 'សណ្ដាន់' },
  'kampong-thom--santuk': { nameKm: 'សន្ទុក' },
  'kampong-thom--stoung': { nameKm: 'ស្ទោង' },
  'kampong-thom--stueng-saen': { nameKm: 'ស្ទឹងសែន', adminType: 'municipality' },

  // Kampot (8 in 2014; +1 Bokor Municipality in 2021)
  'kampot--angkor-chey': { nameKm: 'អង្គរជ័យ' },
  'kampot--banteay-meas': { nameKm: 'បន្ទាយមាស' },
  'kampot--chhuk': { nameKm: 'ឈូក' },
  'kampot--chum-kiri': { nameKm: 'ជុំគិរី' },
  'kampot--dang-tong': { nameKm: 'ដងទង់' },
  'kampot--kampong-trach': { nameKm: 'កំពង់ត្រាច' },
  'kampot--kampot': { nameKm: 'កំពត', adminType: 'municipality' },
  'kampot--tuek-chhou': { nameKm: 'ទឹកឈូ' },

  // Kandal (11 in 2014; +2 Sampeou Poun & Akreiy Ksatr in Dec 2022)
  'kandal--angk-snuol': { nameKm: 'អង្គស្នួល' },
  'kandal--kandal-stueng': { nameKm: 'កណ្ដាលស្ទឹង' },
  'kandal--kaoh-thum': { nameKm: 'កោះធំ' },
  'kandal--khsach-kandal': { nameKm: 'ខ្សាច់កណ្ដាល' },
  'kandal--kien-svay': { nameKm: 'កៀនស្វាយ' },
  'kandal--leuk-daek': { nameKm: 'លើកដែក' },
  'kandal--lvea-aem': { nameKm: 'ល្វាឯម' },
  'kandal--mukh-kampul': { nameKm: 'មុខកំពូល' },
  'kandal--ponhea-lueu': { nameKm: 'ពញាឮ' },
  'kandal--s-ang': { nameKm: 'ស្អាង' },
  'kandal--ta-khmau': { nameKm: 'តាខ្មៅ', adminType: 'municipality' },

  // Kep (2)
  'kep--damnak-chang-aeur': { nameKm: 'ដំណាក់ចង្អើរ' },
  'kep--kaeb': { nameKm: 'កែប', adminType: 'municipality', altSpellings: ['Kep'] },

  // Koh Kong (7)
  'koh-kong--botum-sakor': { nameKm: 'បុទុមសាគរ' },
  'koh-kong--kaoh-kong': { nameKm: 'កោះកុង' },
  'koh-kong--khemara-phoumin': { nameKm: 'ខេមរភូមិន្ទ', adminType: 'municipality' },
  'koh-kong--kiri-sakor': { nameKm: 'គិរីសាគរ' },
  'koh-kong--mondol-seima': { nameKm: 'មណ្ឌលសីមា' },
  'koh-kong--srae-ambel': { nameKm: 'ស្រែអំបិល' },
  'koh-kong--thma-bang': { nameKm: 'ថ្មបាំង' },

  // Kratie (6 in 2014; +1 Ou Krieng Saenchey in Dec 2022)
  'kratie--chetr-borei': { nameKm: 'ចិត្របុរី' },
  'kratie--chhloung': { nameKm: 'ឆ្លូង' },
  'kratie--kracheh': { nameKm: 'ក្រចេះ', adminType: 'municipality', altSpellings: ['Kratie'] },
  'kratie--prek-prasab': { nameKm: 'ព្រែកប្រសព្វ' },
  'kratie--sambour': { nameKm: 'សំបូរ' },
  'kratie--snuol': { nameKm: 'ស្នួល' },

  // Mondulkiri (5)
  'mondulkiri--kaev-seima': { nameKm: 'កែវសីមា' },
  'mondulkiri--kaoh-nheaek': { nameKm: 'កោះញែក' },
  'mondulkiri--ou-reang': { nameKm: 'អូររាំង' },
  'mondulkiri--pech-chreada': { nameKm: 'ពេជ្រាដា' },
  'mondulkiri--saen-monourom': { nameKm: 'សែនមនោរម្យ', adminType: 'municipality' },

  // Oddar Meanchey (5)
  'oddar-meanchey--anlong-veaeng': { nameKm: 'អន្លង់វែង' },
  'oddar-meanchey--banteay-ampil': { nameKm: 'បន្ទាយអំពិល' },
  'oddar-meanchey--chong-kal': { nameKm: 'ចុងកាល់' },
  'oddar-meanchey--samraong': { nameKm: 'សំរោង', adminType: 'municipality' },
  'oddar-meanchey--trapeang-prasat': { nameKm: 'ត្រពាំងប្រាសាទ' },

  // Pailin (2)
  'pailin--pailin': { nameKm: 'ប៉ៃលិន', adminType: 'municipality' },
  'pailin--sala-krau': { nameKm: 'សាលាក្រៅ' },

  // Phnom Penh (12 in 2014; +2 Boeng Keng Kang & Kamboul in 2019)
  'phnom-penh--chamkar-mon': { nameKm: 'ចំការមន', adminType: 'khan' },
  'phnom-penh--chbar-ampov': { nameKm: 'ច្បារអំពៅ', adminType: 'khan' },
  'phnom-penh--chraoy-chongvar': { nameKm: 'ជ្រោយចង្វារ', adminType: 'khan' },
  'phnom-penh--dangkao': { nameKm: 'ដង្កោ', adminType: 'khan' },
  'phnom-penh--doun-penh': { nameKm: 'ដូនពេញ', adminType: 'khan' },
  'phnom-penh--mean-chey': { nameKm: 'មានជ័យ', adminType: 'khan' },
  'phnom-penh--praek-pnov': { nameKm: 'ព្រែកព្នៅ', adminType: 'khan' },
  'phnom-penh--prampir-meakkakra': { nameKm: '៧មករា', adminType: 'khan', altSpellings: ['7 Makara', 'Prampir Makara'] },
  'phnom-penh--pur-senchey': { nameKm: 'ពោធិ៍សែនជ័យ', adminType: 'khan', altSpellings: ['Pou Senchey'] },
  'phnom-penh--russey-keo': { nameKm: 'ឫស្សីកែវ', adminType: 'khan' },
  'phnom-penh--saensokh': { nameKm: 'សែនសុខ', adminType: 'khan', altSpellings: ['Sen Sok'] },
  'phnom-penh--tuol-kouk': { nameKm: 'ទួលគោក', adminType: 'khan', altSpellings: ['Toul Kork'] },

  // Preah Sihanouk (4 in 2014; +1 Kaoh Rung Municipality in 2019)
  'preah-sihanouk--kampong-seila': { nameKm: 'កំពង់សីលា' },
  'preah-sihanouk--preah-sihanouk': { nameKm: 'ព្រះសីហនុ', adminType: 'municipality', altSpellings: ['Sihanoukville'] },
  'preah-sihanouk--prey-nob': { nameKm: 'ព្រៃនប់' },
  'preah-sihanouk--stueng-hav': { nameKm: 'ស្ទឹងហាវ' },

  // Preah Vihear (8)
  'preah-vihear--chey-saen': { nameKm: 'ជ័យសែន' },
  'preah-vihear--chhaeb': { nameKm: 'ឆែប' },
  'preah-vihear--choam-ksant': { nameKm: 'ជាំក្សាន្ត' },
  'preah-vihear--kuleaen': { nameKm: 'គូលែន' },
  'preah-vihear--preah-vihear': { nameKm: 'ព្រះវិហារ', adminType: 'municipality' },
  'preah-vihear--rovieng': { nameKm: 'រវៀង' },
  'preah-vihear--sangkum-thmei': { nameKm: 'សង្គមថ្មី' },
  'preah-vihear--tbaeng-mean-chey': { nameKm: 'ត្បែងមានជ័យ' },

  // Prey Veng (13)
  'prey-veng--ba-phnum': { nameKm: 'បាភ្នំ' },
  'prey-veng--kamchay-mear': { nameKm: 'កំចាយមារ' },
  'prey-veng--kampong-trabaek': { nameKm: 'កំពង់ត្របែក' },
  'prey-veng--kanhchriech': { nameKm: 'កញ្ជ្រៀច' },
  'prey-veng--me-sang': { nameKm: 'មេសាង' },
  'prey-veng--pea-reang': { nameKm: 'ពារាំង' },
  'prey-veng--peam-chor': { nameKm: 'ពាមជរ' },
  'prey-veng--peam-ro': { nameKm: 'ពាមរក៍' },
  'prey-veng--preah-sdach': { nameKm: 'ព្រះស្ដេច' },
  'prey-veng--prey-veng': { nameKm: 'ព្រៃវែង', adminType: 'municipality' },
  'prey-veng--pur-rieng': { nameKm: 'ពោធិ៍រៀង' },
  'prey-veng--sithor-kandal': { nameKm: 'ស៊ីធរកណ្ដាល' },
  'prey-veng--svay-antor': { nameKm: 'ស្វាយអន្ទរ' },

  // Pursat (6 in 2014; +1 Ta Lou Senchey in 2019)
  'pursat--bakan': { nameKm: 'បាកាន' },
  'pursat--kandieng': { nameKm: 'កណ្ដៀង' },
  'pursat--krakor': { nameKm: 'ក្រគរ' },
  'pursat--phnum-kravanh': { nameKm: 'ភ្នំក្រវាញ' },
  'pursat--pursat': { nameKm: 'ពោធិ៍សាត់', adminType: 'municipality' },
  'pursat--veal-veaeng': { nameKm: 'វាលវែង' },

  // Ratanakiri (9)
  'ratanakiri--andoung-meas': { nameKm: 'អណ្ដូងមាស' },
  'ratanakiri--ban-lung': { nameKm: 'បានលុង', adminType: 'municipality' },
  'ratanakiri--bar-kaev': { nameKm: 'បរកែវ' },
  'ratanakiri--koun-mom': { nameKm: 'កូនមុំ' },
  'ratanakiri--lumphat': { nameKm: 'លំផាត់' },
  'ratanakiri--ou-chum': { nameKm: 'អូរជុំ' },
  'ratanakiri--ou-ya-dav': { nameKm: 'អូរយ៉ាដាវ' },
  'ratanakiri--ta-veaeng': { nameKm: 'តាវែង' },
  'ratanakiri--veun-sai': { nameKm: 'វើនសៃ' },

  // Siem Reap (12 in 2014; +1 Run Ta Aek Techo Sen in Jan 2024)
  'siem-reap--angkor-chum': { nameKm: 'អង្គរជុំ' },
  'siem-reap--angkor-thum': { nameKm: 'អង្គរធំ' },
  'siem-reap--banteay-srei': { nameKm: 'បន្ទាយស្រី' },
  'siem-reap--chi-kraeng': { nameKm: 'ជីក្រែង' },
  'siem-reap--kralanh': { nameKm: 'ក្រឡាញ់' },
  'siem-reap--prasat-bakong': { nameKm: 'ប្រាសាទបាគង' },
  'siem-reap--puok': { nameKm: 'ពួក' },
  'siem-reap--siem-reap': { nameKm: 'សៀមរាប', adminType: 'municipality' },
  'siem-reap--soutr-nikom': { nameKm: 'សូទ្រនិគម' },
  'siem-reap--srei-snam': { nameKm: 'ស្រីស្នំ' },
  'siem-reap--svay-leu': { nameKm: 'ស្វាយលើ' },
  'siem-reap--varin': { nameKm: 'វ៉ារិន' },

  // Stung Treng (5 in 2014; +1 Borei O'Svay Senchey in 2019)
  'stung-treng--sesan': { nameKm: 'សេសាន' },
  'stung-treng--siem-bouk': { nameKm: 'សៀមបូក' },
  'stung-treng--siem-pang': { nameKm: 'សៀមប៉ាង' },
  'stung-treng--stueng-traeng': { nameKm: 'ស្ទឹងត្រែង', adminType: 'municipality', altSpellings: ['Stung Treng'] },
  'stung-treng--thala-barivat': { nameKm: 'ថាឡាបរិវ៉ាត់' },

  // Svay Rieng (8)
  'svay-rieng--bavet': { nameKm: 'បាវិត', adminType: 'municipality' },
  'svay-rieng--chantrea': { nameKm: 'ចន្ទ្រា' },
  'svay-rieng--kampong-rou': { nameKm: 'កំពង់រោទិ៍' },
  'svay-rieng--romeas-haek': { nameKm: 'រមាសហែក' },
  'svay-rieng--rumduol': { nameKm: 'រំដួល' },
  'svay-rieng--svay-chrum': { nameKm: 'ស្វាយជ្រំ' },
  'svay-rieng--svay-rieng': { nameKm: 'ស្វាយរៀង', adminType: 'municipality' },
  'svay-rieng--svay-teab': { nameKm: 'ស្វាយទាប' },

  // Takeo (10)
  'takeo--angkor-borei': { nameKm: 'អង្គរបុរី' },
  'takeo--bati': { nameKm: 'បាទី' },
  'takeo--borei-cholsar': { nameKm: 'បូរីជលសារ' },
  'takeo--doun-kaev': { nameKm: 'ដូនកែវ', adminType: 'municipality', altSpellings: ['Takeo Town'] },
  'takeo--kaoh-andaet': { nameKm: 'កោះអណ្ដែត' },
  'takeo--kiri-vong': { nameKm: 'គិរីវង់' },
  'takeo--prey-kabbas': { nameKm: 'ព្រៃកប្បាស' },
  'takeo--samraong': { nameKm: 'សំរោង' },
  'takeo--tram-kak': { nameKm: 'ត្រាំកក់' },
  'takeo--treang': { nameKm: 'ទ្រាំង' },

  // Tboung Khmum (7)
  'tboung-khmum--dambae': { nameKm: 'តំបែរ' },
  'tboung-khmum--krouch-chhmar': { nameKm: 'ក្រូចឆ្មារ' },
  'tboung-khmum--memot': { nameKm: 'មេមត់' },
  'tboung-khmum--ou-reang-ov': { nameKm: 'អូររាំងឪ' },
  'tboung-khmum--ponhea-kraek': { nameKm: 'ពញាក្រែក' },
  'tboung-khmum--suong': { nameKm: 'សួង', adminType: 'municipality' },
  'tboung-khmum--tboung-khmum': { nameKm: 'ត្បូងឃ្មុំ' },
};

export interface Post2014AdminUnit {
  id: string;
  nameEn: string;
  nameKm: string;
  provinceId: string;
  adminType: 'district' | 'municipality' | 'khan';
  establishedYear: number;
  subDecreeNote: string;
  subDecreeNoteKm?: string;
  splitFromDistrictIds: string[];
  approximateCenter: [number, number];
  includedIn2023Gazetteer: boolean;
  boundaryStatus: 'post-2014-no-polygon';
}

/**
 * Reconciles the 2014 geoBoundaries ADM2 geometry dataset (197 polygons)
 * with the Oct 2023 Cambodia Gazetteer (208 ADM2 units: 197 + 11)
 * and Sub-Decrees No. 07 and 201 in 2024 (210 ADM2 units).
 *
 * No polygon geometries are fabricated for these units; map focus uses
 * their documented approximate center / parent 2014 boundary reference.
 */
export const POST_2014_ADMIN_UNITS: Post2014AdminUnit[] = [
  {
    id: 'phnom-penh--boeng-keng-kang',
    nameEn: 'Boeng Keng Kang',
    nameKm: 'បឹងកេងកង',
    provinceId: 'phnom-penh',
    adminType: 'khan',
    establishedYear: 2019,
    subDecreeNote: 'Created in 2019 from 7 sangkats of Khan Chamkar Mon',
    splitFromDistrictIds: ['phnom-penh--chamkar-mon'],
    approximateCenter: [104.918, 11.549],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'phnom-penh--kamboul',
    nameEn: 'Kamboul',
    nameKm: 'កំបូល',
    provinceId: 'phnom-penh',
    adminType: 'khan',
    establishedYear: 2019,
    subDecreeNote: 'Created in 2019 from sangkats of Khan Pou Senchey and Khan Dangkao',
    splitFromDistrictIds: ['phnom-penh--pur-senchey', 'phnom-penh--dangkao'],
    approximateCenter: [104.785, 11.525],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'preah-sihanouk--kaoh-rung',
    nameEn: 'Kaoh Rung',
    nameKm: 'កោះរ៉ុង',
    provinceId: 'preah-sihanouk',
    adminType: 'municipality',
    establishedYear: 2019,
    subDecreeNote: 'Elevated in 2019 to island municipality covering Koh Rong and Koh Rong Sanloem',
    splitFromDistrictIds: ['preah-sihanouk--preah-sihanouk'],
    approximateCenter: [103.275, 10.725],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'pursat--ta-lou-senchey',
    nameEn: 'Ta Lou Senchey',
    nameKm: 'តាលោសែនជ័យ',
    provinceId: 'pursat',
    adminType: 'district',
    establishedYear: 2019,
    subDecreeNote: 'Created in 2019 from communes of Bakan and Phnum Kravanh districts',
    splitFromDistrictIds: ['pursat--bakan', 'pursat--phnum-kravanh'],
    approximateCenter: [103.67, 12.42],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'stung-treng--borei-o-svay-senchey',
    nameEn: "Borei O'Svay Senchey",
    nameKm: 'បុរីអូរស្វាយសែនជ័យ',
    provinceId: 'stung-treng',
    adminType: 'district',
    establishedYear: 2019,
    subDecreeNote: 'Created in 2019 along the northern Mekong Ramsar border from Thala Barivat',
    splitFromDistrictIds: ['stung-treng--thala-barivat'],
    approximateCenter: [105.97, 13.88],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'kampong-thom--taing-kouk',
    nameEn: 'Taing Kouk',
    nameKm: 'តាំងគោក',
    provinceId: 'kampong-thom',
    adminType: 'district',
    establishedYear: 2019,
    subDecreeNote: 'Created in 2019 by dividing Baray District in southern Kampong Thom',
    splitFromDistrictIds: ['kampong-thom--baray'],
    approximateCenter: [105.09, 12.27],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'kampot--bokor',
    nameEn: 'Bokor',
    nameKm: 'បូកគោ',
    provinceId: 'kampot',
    adminType: 'municipality',
    establishedYear: 2021,
    subDecreeNote: 'Sub-Decree No. 38 (March 2021), created from 3 communes of Tuek Chhou District',
    splitFromDistrictIds: ['kampot--tuek-chhou'],
    approximateCenter: [104.045, 10.625],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'kampong-speu--odongk-maecheay',
    nameEn: 'Odongk Maecheay',
    nameKm: 'ឧដុង្គម៉ែជ័យ',
    provinceId: 'kampong-speu',
    adminType: 'municipality',
    establishedYear: 2022,
    subDecreeNote: 'Sub-Decree No. 270–271 (Dec 2022), split from Odongk District (remaining rural communes reorganized as Sameakki Monichey)',
    splitFromDistrictIds: ['kampong-speu--odongk'],
    approximateCenter: [104.745, 11.79],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'kandal--sampeou-poun',
    nameEn: 'Sampeou Poun',
    nameKm: 'សំពៅពូន',
    provinceId: 'kandal',
    adminType: 'municipality',
    establishedYear: 2022,
    subDecreeNote: 'Sub-Decree No. 269 (Dec 2022), created from 5 communes of Kaoh Thum District',
    splitFromDistrictIds: ['kandal--kaoh-thum'],
    approximateCenter: [105.085, 10.97],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'kandal--akreiy-ksatr',
    nameEn: 'Akreiy Ksatr',
    nameKm: 'អរិយក្សត្រ',
    provinceId: 'kandal',
    adminType: 'municipality',
    establishedYear: 2022,
    subDecreeNote: 'Sub-Decree No. 272 (Dec 2022), created from 6 communes of Khsach Kandal & 5 communes of Lvea Aem',
    splitFromDistrictIds: ['kandal--khsach-kandal', 'kandal--lvea-aem'],
    approximateCenter: [104.985, 11.555],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'kratie--ou-krieng-saenchey',
    nameEn: 'Ou Krieng Saenchey',
    nameKm: 'អូរគ្រៀងសែនជ័យ',
    provinceId: 'kratie',
    adminType: 'district',
    establishedYear: 2022,
    subDecreeNote: 'Sub-Decree No. 270 (Dec 2022), created from 5 communes of Sambour District',
    splitFromDistrictIds: ['kratie--sambour'],
    approximateCenter: [106.28, 12.78],
    includedIn2023Gazetteer: true,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'siem-reap--run-ta-aek-techo-sen',
    nameEn: 'Run Ta Aek Techo Sen',
    nameKm: 'រុនតាឯកតេជោសែន',
    provinceId: 'siem-reap',
    adminType: 'municipality',
    establishedYear: 2024,
    subDecreeNote: 'Sub-Decree No. 07 (11 Jan 2024), created from Run Ta Aek (Banteay Srei) & Balong (Prasat Bakong)',
    splitFromDistrictIds: ['siem-reap--banteay-srei', 'siem-reap--prasat-bakong'],
    approximateCenter: [104.03, 13.52],
    includedIn2023Gazetteer: false,
    boundaryStatus: 'post-2014-no-polygon',
  },
  {
    id: 'preah-sihanouk--kampong-soam',
    nameEn: 'Kampong Soam',
    nameKm: 'កំពង់សោម',
    provinceId: 'preah-sihanouk',
    adminType: 'municipality',
    establishedYear: 2024,
    subDecreeNote: 'Sub-Decree No. 201 (28 Aug 2024). Prey Nob transferred Ream, Bet Trang, Ou Oknha Heng, Boeng Ta Prum and Ou Chrov.',
    subDecreeNoteKm: 'អនុក្រឹត្យលេខ ២០១ ចុះថ្ងៃទី ២៨ ខែសីហា ឆ្នាំ ២០២៤។ ក្រុងកំពង់សោមត្រូវបានបង្កើតដោយកាត់យកឃុំរាម បិតត្រាង អូរឧកញ៉ាហេង បឹងតាព្រហ្ម និងអូរជ្រៅពីស្រុកព្រៃនប់។',
    splitFromDistrictIds: ['preah-sihanouk--prey-nob'],
    // Existing Ream National Park map point, used as a navigation anchor.
    approximateCenter: [103.67917, 10.525],
    includedIn2023Gazetteer: false,
    boundaryStatus: 'post-2014-no-polygon',
  },
];

export const ADMIN_DATASET_METADATA = {
  namingDataset: 'MLMUPC / NCDD Gazetteer of Cambodia (October 2023) and 2024 Sub-Decrees No. 07 and 201',
  namingDatasetYear: '2023–2024',
  boundaryGeometryDataset: 'geoBoundaries KHM ADM0 (2017), ADM1 (2017), ADM2 (2014 / ODC)',
  boundaryGeometryYearAdm1: '2017',
  boundaryGeometryYearAdm2: '2014',
  officialProvincesCount: 25,
  gazetteer2023DistrictCount: 208,
  gazetteer2024DistrictCount: 210,
  geoBoundaries2014PolygonCount: 197,
  gazetteer2023CommuneCount: 1652,
  gazetteer2023VillageCount: 14595,
};

export function getAdminPrefixKm(adminType: AdminClassification): string {
  switch (adminType) {
    case 'capital':
      return 'រាជធានី';
    case 'province':
      return 'ខេត្ត';
    case 'municipality':
      return 'ក្រុង';
    case 'khan':
      return 'ខណ្ឌ';
    case 'district':
      return 'ស្រុក';
    case 'commune':
      return 'ឃុំ';
    case 'sangkat':
      return 'សង្កាត់';
    case 'village':
      return 'ភូមិ';
    default:
      return '';
  }
}

export function formatFullAdminNameKm(
  shortNameKm: string,
  adminType: AdminClassification,
): string {
  const prefix = getAdminPrefixKm(adminType);
  if (!prefix) return shortNameKm;
  if (shortNameKm.startsWith(prefix)) return shortNameKm;
  return `${prefix}${shortNameKm}`;
}
