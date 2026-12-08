/**
 * Verified Physical Geography, Hydrology, Mountain, Island & Protected Area Dataset for Cambodia
 *
 * Sources:
 * - Mekong River Commission (MRC) — Lower Mekong Hydrology & Tonle Sap Seasonal Pulse
 * - Ministry of Environment (MoE) — Protected Areas System of Cambodia
 * - Open Development Cambodia (ODC) — Physical Geography, Watersheds & Ramsar Wetlands
 * - National Institute of Statistics (NIS) & FAO Cambodia
 *
 * All measurements cite reference sources; unverified values are omitted rather than invented.
 * River paths represent generalized regional-scale cartographic centerlines (1:1,000,000 orientation),
 * not high-resolution engineering surveys.
 */

import type { LocalizedText } from '@/schemas/atlas.schema';

export type PhysicalFeatureCategory =
  | 'mountain-range'
  | 'peak'
  | 'plateau'
  | 'river'
  | 'lake'
  | 'waterfall'
  | 'wetland'
  | 'island'
  | 'coast'
  | 'national-park'
  | 'wildlife-sanctuary'
  | 'biosphere-reserve';

export interface PhysicalFeature {
  id: string;
  name: LocalizedText;
  category: PhysicalFeatureCategory;
  coordinates: [number, number];
  provinceIds: string[];
  elevationMeters?: number;
  lengthKm?: number;
  areaKm2?: number;
  establishedYear?: number;
  measurementNote?: string;
  summary: LocalizedText;
  environmentalSignificance: LocalizedText;
  seasonalNote?: LocalizedText;
  relatedLandmarkIds?: string[];
  sourceIds: string[];
  verificationStatus: 'verified' | 'partially-verified';
}

export interface RiverGeometryLine {
  id: string;
  nameEn: string;
  nameKm: string;
  kind: 'mainstem' | 'tributary' | 'distributary';
  coordinates: [number, number][];
}

export const PHYSICAL_FEATURES: PhysicalFeature[] = [
  // === MOUNTAINS & RANGES ===
  {
    id: 'phys-phnom-aural',
    name: { en: 'Phnom Aural', km: 'ភ្នំឱរ៉ាល់' },
    category: 'peak',
    coordinates: [104.1725, 12.0333],
    provinceIds: ['kampong-speu', 'pursat', 'kampong-chhnang'],
    elevationMeters: 1813,
    measurementNote: 'Highest peak in Cambodia (1,813 m above sea level; eastern Cardamom massif)',
    summary: {
      en: 'Rising 1,813 meters at the eastern flank of the Cardamom range, Phnom Aural is the highest mountain peak in the Kingdom of Cambodia, crowned by mossy montane cloud forest.',
      km: 'ភ្នំឱរ៉ាល់មានកម្ពស់ ១,៨១៣ ម៉ែត្រ គឺជាកំពូលភ្នំខ្ពស់ជាងគេបំផុតក្នុងព្រះរាជាណាចក្រកម្ពុជា ស្ថិតនៅផ្នែកខាងកើតនៃជួរភ្នំក្រវាញ និងគ្របដណ្តប់ដោយព្រៃស្រោងភ្នំខ្ពស់។',
    },
    environmentalSignificance: {
      en: 'Protected inside Phnom Aural Wildlife Sanctuary (established 1993), sheltering endangered highland flora, gibbons, and headwater streams feeding the Tonle Sap and coastal basins.',
      km: 'ស្ថិតក្នុងដែនជម្រកសត្វព្រៃភ្នំឱរ៉ាល់ (បង្កើតឆ្នាំ ១៩៩៣) ដែលការពារប្រព័ន្ធអេកូឡូស៊ីព្រៃភ្នំ និងប្រភពទឹកសំខាន់ៗ។',
    },
    relatedLandmarkIds: ['phnom-aural'],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-cardamom-mountains',
    name: { en: 'Cardamom Mountains (Krâvanh)', km: 'ជួរភ្នំក្រវាញ' },
    category: 'mountain-range',
    coordinates: [103.52, 11.95],
    provinceIds: ['koh-kong', 'pursat', 'kampong-speu', 'battambang', 'pailin'],
    elevationMeters: 1813,
    summary: {
      en: 'Cambodia’s largest and most rugged mountain system, stretching across southwestern Cambodia from the Thai border to Kampong Speu and containing one of mainland Southeast Asia’s largest intact rainforest blocks.',
      km: 'ជួរភ្នំក្រវាញគឺជាប្រព័ន្ធភ្នំធំជាងគេនៅកម្ពុជា លាតសន្ធឹងនៅភាគនិរតីប្រទេស និងជាតំបន់ព្រៃត្រូពិកដ៏ធំ និងសម្បូរជីវចម្រុះបំផុតមួយនៅអាស៊ីអាគ្នេយ៍។',
    },
    environmentalSignificance: {
      en: 'Captures intense southwest monsoon rainfall (exceeding 3,000–4,000 mm/year on windward slopes), regulates regional hydrology, and sustains Asian elephants, clouded leopards, and Siamese crocodiles.',
      km: 'ជាតំបន់ទទួលទឹកភ្លៀងមូសុងច្រើនបំផុត រក្សាលំនឹងធនធានទឹក និងជាជម្រកសត្វព្រៃកម្រដូចជា ដំរីអាស៊ី ខ្លាពពក និងក្រពើភ្នំ។',
    },
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-phnom-samkos',
    name: { en: 'Phnom Samkos', km: 'ភ្នំសំកុស' },
    category: 'peak',
    coordinates: [102.981, 12.167],
    provinceIds: ['pursat', 'koh-kong'],
    elevationMeters: 1717,
    measurementNote: 'Second-highest documented peak in Cambodia (~1,717 m)',
    summary: {
      en: 'The second-highest peak in Cambodia, rising in western Pursat within Phnom Samkos Wildlife Sanctuary in the western Cardamom range.',
      km: 'កំពូលភ្នំខ្ពស់លំដាប់ទីពីរនៅកម្ពុជា មានកម្ពស់ប្រហែល ១,៧១៧ ម៉ែត្រ ស្ថិតក្នុងដែនជម្រកសត្វព្រៃភ្នំសំកុស ខេត្តពោធិ៍សាត់។',
    },
    environmentalSignificance: {
      en: 'Supports rare montane evergreen ecosystems, karst limestone outcrops, and endemic amphibians discovered in 21st-century biological surveys.',
      km: 'មានប្រព័ន្ធអេកូឡូស៊ីព្រៃស្រោងភ្នំខ្ពស់ ថ្មកំបោរ និងជីវចម្រុះកម្រជាច្រើនប្រភេទ។',
    },
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-dangrek-mountains',
    name: { en: 'Dângrêk Mountains', km: 'ជួរភ្នំដងរែក' },
    category: 'mountain-range',
    coordinates: [104.55, 14.37],
    provinceIds: ['preah-vihear', 'oddar-meanchey', 'banteay-meanchey'],
    elevationMeters: 753,
    lengthKm: 320,
    summary: {
      en: 'A steep sandstone escarpment running roughly 320 km east–west along Cambodia’s northern frontier, crowned by the cliff-top UNESCO World Heritage Temple of Preah Vihear.',
      km: 'ជួរភ្នំដងរែកគឺជាជម្រាលថ្មភក់ដ៏ចោតប្រវែងប្រហែល ៣២០ គ.ម តាមបណ្តោយព្រំដែនភាគខាងជើងកម្ពុជា ដែលមានប្រាសាទព្រះវិហារដ៏ល្បីល្បាញលើកំពូលភ្នំ។',
    },
    environmentalSignificance: {
      en: 'Forms the natural watershed divide between Cambodia’s Tonle Sap/Mekong lowlands and the Khorat Plateau to the north.',
      km: 'ជាព្រំប្រទល់បែងចែកអាងទឹកធម្មជាតិរវាងវាលទំនាបកម្ពុជា និងខ្ពង់រាបភាគខាងជើង។',
    },
    relatedLandmarkIds: ['preah-vihear-temple'],
    sourceIds: ['unesco-preah-vihear', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-elephant-mountains',
    name: { en: 'Dâmrei (Elephant) Mountains', km: 'ជួរភ្នំដំរី' },
    category: 'mountain-range',
    coordinates: [104.04, 10.75],
    provinceIds: ['kampot', 'kampong-speu', 'preah-sihanouk'],
    elevationMeters: 1081,
    summary: {
      en: 'The southeastern extension of the Cardamom system, rising abruptly above the Gulf of Thailand coast to form the cool sandstone plateau of Phnom Bokor (1,081 m).',
      km: 'ជួរភ្នំដំរីជាផ្នែកបន្តភាគអាគ្នេយ៍នៃជួរភ្នំក្រវាញ ដែលលេចឡើងខ្ពស់លើឆ្នេរសមុទ្រខេត្តកំពត រួមមានខ្ពង់រាបភ្នំបូកគោ (១,០៨១ ម៉ែត្រ)។',
    },
    environmentalSignificance: {
      en: 'Protected largely within Preah Monivong Bokor National Park; intercepts marine moisture to sustain dense cloud forests and carnivorous pitcher plants (Nepenthes).',
      km: 'ភាគច្រើនស្ថិតក្នុងឧទ្យានជាតិព្រះមុនីវង្សបូកគោ សម្បូរដោយព្រៃពពក និងរុក្ខជាតិបំពង់ក្រឡោម។',
    },
    relatedLandmarkIds: ['bokor-mountain'],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-phnom-kulen',
    name: { en: 'Phnom Kulen Plateau', km: 'ខ្ពង់រាបភ្នំគូលែន' },
    category: 'plateau',
    coordinates: [104.106, 13.567],
    provinceIds: ['siem-reap'],
    elevationMeters: 487,
    summary: {
      en: 'Sacred sandstone massif northeast of Angkor where Jayavarman II proclaimed sovereign rule in 802 CE (Mahendraparvata), supplying both Angkor’s carved sandstone quarries and the Siem Reap River.',
      km: 'ខ្ពង់រាបថ្មភក់ដ៏ពិសិដ្ឋនៅភាគឦសានតំបន់អង្គរ ជាទីដែលព្រះបាទជ័យវរ្ម័នទី២ ប្រារព្ធពិធីរាជាភិសេកឆ្នាំ ៨០២ និងជាប្រភពទឹក និងថ្មភក់សាងសង់ប្រាសាទអង្គរ។',
    },
    environmentalSignificance: {
      en: 'Critical forested recharge zone feeding the Siem Reap and Puok river catchments that historically irrigated Angkor’s baray network.',
      km: 'ជាតំបន់ព្រៃប្រភពទឹកដ៏សំខាន់បំផុតសម្រាប់ស្ទឹងសៀមរាប និងប្រព័ន្ធធារាសាស្ត្រតំបន់អង្គរ។',
    },
    relatedLandmarkIds: ['phnom-kulen', 'kbal-spean'],
    sourceIds: ['apsara-authority', 'moe-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-mondulkiri-plateau',
    name: { en: 'Mondulkiri Highlands', km: 'ខ្ពង់រាបមណ្ឌលគិរី' },
    category: 'plateau',
    coordinates: [107.19, 12.46],
    provinceIds: ['mondulkiri'],
    elevationMeters: 800,
    summary: {
      en: 'Rolling basaltic hills, pine-savanna grasslands, and forested river valleys averaging 600–800 meters in eastern Cambodia, homeland of Indigenous Bunong communities.',
      km: 'ខ្ពង់រាបភ្នំរលកដីក្រហម និងវាលស្មៅព្រៃស្រល់នៅភាគខាងកើតកម្ពុជា ដែលជាទឹកដីប្រពៃណីរបស់ជនជាតិដើមភាគតិចព្នង។',
    },
    environmentalSignificance: {
      en: 'Anchors the Eastern Plains Landscape, including Keo Seima, Phnom Prich, and Srepok wildlife sanctuaries.',
      km: 'ជាបេះដូងនៃតំបន់វាលទំនាបភាគខាងកើត រួមមានដែនជម្រកសត្វព្រៃកែវសីមា ភ្នំព្រេច និងស្រែពក។',
    },
    relatedLandmarkIds: ['bou-sra-waterfall'],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },

  // === RIVERS, LAKES, WATERFALLS & WETLANDS ===
  {
    id: 'phys-mekong-river',
    name: { en: 'Mekong River', km: 'ទន្លេមេគង្គ' },
    category: 'river',
    coordinates: [105.98, 12.65],
    provinceIds: ['stung-treng', 'kratie', 'kampong-cham', 'tboung-khmum', 'kandal', 'phnom-penh', 'prey-veng'],
    lengthKm: 486,
    measurementNote: 'Approximately 486 km flows through Cambodia (out of ~4,350 km total river length)',
    summary: {
      en: 'Entering Cambodia across the Khone–Sopheakmit rapids in Stung Treng, the Mekong flows ~486 km southward through Kratie, Kampong Cham, and Phnom Penh’s Chaktomuk confluence before dividing into the Mekong and Bassac channels toward the delta.',
      km: 'ទន្លេមេគង្គហូរចូលកម្ពុជាតាមខេត្តស្ទឹងត្រែង មានប្រវែងប្រហែល ៤៨៦ គ.ម ក្នុងទឹកដីកម្ពុជា ឆ្លងកាត់ក្រចេះ កំពង់ចាម ត្បូងឃ្មុំ កណ្ដាល ភ្នំពេញ និងព្រៃវែង។',
    },
    environmentalSignificance: {
      en: 'Drives Cambodia’s annual flood pulse, deposits nutrient-rich alluvial silt across the central plains, supports one of the world’s most productive inland fisheries, and shelters the critically endangered Mekong Irrawaddy dolphin.',
      km: 'ជំរុញចង្វាក់ទឹកជំនន់ប្រចាំឆ្នាំ នាំដីល្បាប់មានជីជាតិ ទ្រទ្រង់ផលនេសាទទឹកសាបដ៏សម្បូរបែប និងជាជម្រកសត្វផ្សោតអ៊ីរ៉ាវ៉ាឌី។',
    },
    seasonalNote: {
      en: 'Monsoon discharge peaks between August and October (rising up to 8–10 meters at Phnom Penh), reversing the flow of the Tonle Sap River northward into Tonle Sap Lake.',
      km: 'រដូវវស្សាទឹកទន្លេមេគង្គឡើងខ្ពស់បំផុតពីខែសីហា ដល់តុលា ធ្វើឱ្យទឹកហូរច្រាសតាមទន្លេសាបចូលទៅបឹងទន្លេសាប។',
    },
    relatedLandmarkIds: ['kampi-mekong-dolphins', 'preah-nimith-waterfall'],
    sourceIds: ['mrc-mekong', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-tonle-sap-lake',
    name: { en: 'Tonle Sap Lake', km: 'បឹងទន្លេសាប' },
    category: 'lake',
    coordinates: [104.08, 12.88],
    provinceIds: ['siem-reap', 'battambang', 'pursat', 'kampong-chhnang', 'kampong-thom', 'banteay-meanchey'],
    areaKm2: 2700,
    measurementNote: 'Dry-season surface area ~2,500–2,700 km²; expands to ~12,000–16,000 km² during wet-season flood pulse (MRC)',
    summary: {
      en: 'Southeast Asia’s largest freshwater lake and a UNESCO Biosphere Reserve (designated 1997). Its seasonal expansion and contraction sustains Cambodia’s central floodplain, flooded forests, and floating villages.',
      km: 'បឹងទឹកសាបធំជាងគេនៅអាស៊ីអាគ្នេយ៍ និងជាតំបន់ជីវមណ្ឌល UNESCO (ឆ្នាំ ១៩៩៧) ដែលទ្រទ្រង់ព្រៃលិចទឹក និងភូមិបណ្តែតទឹករាប់សិបកន្លែង។',
    },
    environmentalSignificance: {
      en: 'Provides the majority of Cambodia’s freshwater fish protein and encompasses core biodiversity sanctuaries such as Prek Toal, Boeng Chhmar, and Stung Sen.',
      km: 'ផ្តល់ប្រភពប្រូតេអ៊ីនត្រីទឹកសាបដ៏សំខាន់បំផុតសម្រាប់ប្រជាជនកម្ពុជា និងមានតំបន់ស្នូលជីវចម្រុះដូចជាព្រែកទាល់ និងបឹងឆ្មារ។',
    },
    seasonalNote: {
      en: 'From roughly May/June to October, surging Mekong water pushes up the Tonle Sap River, increasing lake depth from ~1–2 m to 8–10 m and quadrupling surface area. From November to April, flow reverses back to the Mekong — celebrated annually during the Bon Om Touk Water Festival.',
      km: 'ពីខែឧសភា-មិថុនា ដល់តុលា ទឹកទន្លេមេគង្គហូរចូលបឹងទន្លេសាបធ្វើឱ្យផ្ទៃបឹងរីកធំជាង ៤ ដង។ ពីខែវិច្ឆិកា ដល់មេសា ទឹកហូរត្រឡប់ចេញវិញ ដែលប្រារព្ធក្នុងព្រះរាជពិធីបុណ្យអុំទូក។',
    },
    relatedLandmarkIds: ['tonle-sap'],
    sourceIds: ['mrc-mekong', 'moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-tonle-sap-river',
    name: { en: 'Tonle Sap River', km: 'ទន្លេសាប' },
    category: 'river',
    coordinates: [104.76, 11.86],
    provinceIds: ['kampong-chhnang', 'kandal', 'phnom-penh'],
    lengthKm: 120,
    measurementNote: 'Roughly 120 km connecting Tonle Sap Lake to the Chaktomuk four-river junction in Phnom Penh',
    summary: {
      en: 'One of the world’s rare large rivers that reverses direction twice every year, linking Tonle Sap Lake directly to the Mekong at Phnom Penh’s Chaktomuk junction.',
      km: 'ទន្លេសាបគឺជាទន្លេដ៏កម្រក្នុងពិភពលោកដែលផ្លាស់ប្តូរទិសដៅលំហូរទឹកពីរដងក្នុងមួយឆ្នាំ តភ្ជាប់បឹងទន្លេសាបទៅទន្លេមេគង្គនៅចតុមុខ។',
    },
    environmentalSignificance: {
      en: 'Acts as a natural hydraulic regulator, absorbing Mekong monsoon flood peaks to protect downstream plains while releasing stored water during the dry season.',
      km: 'ដើរតួជារនាំងធារាសាស្ត្រធម្មជាតិជួយកាត់បន្ថយទឹកជំនន់រដូវវស្សា និងបញ្ចេញទឹកវិញនៅរដូវប្រាំង។',
    },
    sourceIds: ['mrc-mekong', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-bassac-river',
    name: { en: 'Bassac River (Tonle Basak)', km: 'ទន្លេបាសាក់' },
    category: 'river',
    coordinates: [105.03, 11.24],
    provinceIds: ['phnom-penh', 'kandal'],
    lengthKm: 100,
    measurementNote: 'Approximately 100 km within Cambodia from Chaktomuk to the Vietnam border',
    summary: {
      en: 'Major western distributary of the Mekong branching south at Phnom Penh’s Chaktomuk confluence through Ta Khmau, Sa’ang, and Koh Thom into the Mekong Delta.',
      km: 'ដៃទន្លេមេគង្គដ៏សំខាន់បំបែកចេញពីចំណុចចតុមុខរាជធានីភ្នំពេញ ហូរកាត់ខេត្តកណ្ដាលចុះទៅដីសណ្តទន្លេមេគង្គ។',
    },
    environmentalSignificance: {
      en: 'Irrigates fertile peri-urban vegetable and rice belts across Kandal Province and forms an essential inland waterway.',
      km: 'ស្រោចស្រពតំបន់កសិកម្មដ៏មានជីជាតិក្នុងខេត្តកណ្ដាល និងជាផ្លូវទឹកសំខាន់។',
    },
    sourceIds: ['mrc-mekong', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-3s-rivers',
    name: { en: 'Sekong, Sesan & Srepok (3S Basin)', km: 'ប្រព័ន្ធទន្លេសេកុង សេសាន និងស្រែពក' },
    category: 'river',
    coordinates: [106.55, 13.62],
    provinceIds: ['stung-treng', 'ratanakiri', 'mondulkiri'],
    summary: {
      en: 'Cambodia’s vital northeastern Mekong tributary system — the Sekong, Sesan, and Srepok rivers — converging near Stung Treng town before entering the Mekong mainstem.',
      km: 'ប្រព័ន្ធដៃទន្លេមេគង្គភាគឦសានដ៏សំខាន់ រួមមានទន្លេសេកុង សេសាន និងស្រែពក ដែលប្រសព្វគ្នានៅខេត្តស្ទឹងត្រែងមុនហូរចូលទន្លេមេគង្គ។',
    },
    environmentalSignificance: {
      en: 'Contributes roughly 15–20% of the Lower Mekong’s total annual flow and serves as a critical migratory spawning corridor for Mekong fish species (MRC).',
      km: 'រួមចំណែកប្រហែល ១៥–២០% នៃបរិមាណទឹកទន្លេមេគង្គក្រោម និងជាច្រកបម្លាស់ទីពងកូនរបស់ត្រីទឹកសាប។',
    },
    sourceIds: ['mrc-mekong', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-yeak-laom',
    name: { en: 'Yeak Laom Crater Lake', km: 'បឹងយក្សឡោម' },
    category: 'lake',
    coordinates: [107.018, 13.731],
    provinceIds: ['ratanakiri'],
    areaKm2: 0.45,
    measurementNote: 'Circular volcanic maar roughly 750–800 m wide and ~48 m deep',
    summary: {
      en: 'An almost perfectly circular volcanic crater lake near Ban Lung in Ratanakiri, formed by an ancient phreatomagmatic eruption and steeped in Tampuen Indigenous stewardship.',
      km: 'បឹងភ្នំភ្លើងរាងមូលធម្មជាតិជិតក្រុងបានលុង ខេត្តរតនគិរី មានជម្រៅប្រហែល ៤៨ ម៉ែត្រ និងថែរក្សាដោយសហគមន៍ជនជាតិដើមទំពួន។',
    },
    environmentalSignificance: {
      en: 'Surrounded by regenerating rainforest and managed under a pioneering community-based conservation agreement.',
      km: 'ហ៊ុមព័ទ្ធដោយព្រៃឈើធម្មជាតិ និងគ្រប់គ្រងដោយគំរូអភិរក្សសហគមន៍ដ៏ល្អប្រសើរ។',
    },
    relatedLandmarkIds: ['yeak-laom-lake'],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-stung-treng-ramsar',
    name: { en: 'Stung Treng Mekong Ramsar Wetlands', km: 'តំបន់ដីសើមរ៉ាមសារស្ទឹងត្រែង' },
    category: 'wetland',
    coordinates: [106.01, 13.76],
    provinceIds: ['stung-treng'],
    areaKm2: 146,
    establishedYear: 1999,
    summary: {
      en: 'Internationally recognized Ramsar Wetland stretching 40 km along a braided section of the Mekong north of Stung Treng town, rich in seasonally submerged riverine forests and rocky rapids.',
      km: 'តំបន់ដីសើមរ៉ាមសារអន្តរជាតិប្រវែង ៤០ គ.ម តាមដងទន្លេមេគង្គខាងជើងក្រុងស្ទឹងត្រែង សម្បូរព្រៃលិចទឹក និងកោះថ្មធម្មជាតិ។',
    },
    environmentalSignificance: {
      en: 'Designated in 1999 (14,600 ha); shelters endangered white-shouldered ibis, giant softshell turtles, and critical Mekong fish refuges.',
      km: 'ចុះបញ្ជីឆ្នាំ ១៩៩៩ (១៤,៦០០ ហិកតា) ជាជម្រកសត្វស្លាបកម្រ អណ្ដើកហ្លួង និងមច្ឆជាតិទន្លេមេគង្គ។',
    },
    sourceIds: ['moe-cambodia', 'mrc-mekong'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-bousra-waterfall',
    name: { en: 'Bousra Waterfall', km: 'ទឹកជ្រោះប៊ូស្រា' },
    category: 'waterfall',
    coordinates: [107.419, 12.567],
    provinceIds: ['mondulkiri'],
    summary: {
      en: 'Mondulkiri’s signature multi-tier basalt waterfall cascading through lush highland forest in Pech Chreada District.',
      km: 'ទឹកជ្រោះធម្មជាតិច្រើនជាន់ដ៏ល្បីល្បាញនៅស្រុកពេជ្រាដា ខេត្តមណ្ឌលគិរី។',
    },
    environmentalSignificance: {
      en: 'Fed by forested eastern highland streams feeding the Srepok watershed.',
      km: 'ទទួលប្រភពទឹកពីព្រៃភ្នំខ្ពង់រាបភាគខាងកើតហូរចូលអាងទន្លេស្រែពក។',
    },
    relatedLandmarkIds: ['bou-sra-waterfall'],
    sourceIds: ['odc-cambodia'],
    verificationStatus: 'verified',
  },

  // === ISLANDS & COAST ===
  {
    id: 'phys-koh-rong',
    name: { en: 'Koh Rong & Koh Rong Sanloem Archipelago', km: 'ប្រជុំកោះរ៉ុង និងកោះរ៉ុងសន្លឹម' },
    category: 'island',
    coordinates: [103.275, 10.72],
    provinceIds: ['preah-sihanouk'],
    areaKm2: 78,
    establishedYear: 2018,
    measurementNote: 'Koh Rong island ~78 km²; Koh Rong Marine National Park covers ~524 km² of marine & island habitat',
    summary: {
      en: 'Cambodia’s premier Gulf of Thailand island archipelago, designated as Cambodia’s first Marine National Park in 2018 and elevated to Kaoh Rung Municipality in 2019.',
      km: 'ប្រជុំកោះដ៏ល្បីល្បាញនៅឈូងសមុទ្រថៃ ដែលត្រូវបានបង្កើតជាឧទ្យានជាតិសមុទ្រដំបូងគេនៅកម្ពុជាក្នុងឆ្នាំ ២០១៨។',
    },
    environmentalSignificance: {
      en: 'Protects coral reefs, seagrass beds, mangrove estuaries, and bioluminescent coastal waters.',
      km: 'ការពារផ្កាថ្ម ស្មៅសមុទ្រ ព្រៃកោងកាង និងប្រព័ន្ធអេកូឡូស៊ីសមុទ្រ។',
    },
    relatedLandmarkIds: ['koh-rong'],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-koh-kong-island',
    name: { en: 'Koh Kong Island (Kaoh Kong Krau)', km: 'កោះកុងក្រៅ' },
    category: 'island',
    coordinates: [103.005, 11.335],
    provinceIds: ['koh-kong'],
    areaKm2: 105,
    measurementNote: 'Largest island in Cambodia (~105 km², ~22 km long)',
    summary: {
      en: 'Cambodia’s largest island, stretching ~22 km along the Gulf of Thailand off Koh Kong Province with forested hills, freshwater streams, and unspoiled western beaches.',
      km: 'កោះធំជាងគេបំផុតនៅប្រទេសកម្ពុជា មានផ្ទៃដីប្រហែល ១០៥ គ.ម² គ្របដណ្តប់ដោយព្រៃភ្នំធម្មជាតិ និងឆ្នេរខ្សាច់ស្អាត។',
    },
    environmentalSignificance: {
      en: 'Key marine-terrestrial ecological corridor linking Peam Krasaop mangroves and Cardamom coastal waters.',
      km: 'ជាច្រកអេកូឡូស៊ីសមុទ្រ និងឆ្នេរដ៏សំខាន់ក្បែរព្រៃកោងកាងពាមក្រសោប។',
    },
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-gulf-coast',
    name: { en: 'Gulf of Thailand Coastline', km: 'ឆ្នេរសមុទ្រកម្ពុជា (ឈូងសមុទ្រថៃ)' },
    category: 'coast',
    coordinates: [103.65, 10.6],
    provinceIds: ['koh-kong', 'preah-sihanouk', 'kampot', 'kep'],
    lengthKm: 443,
    measurementNote: 'Official coastline length ~443 km across 4 coastal provinces (MoE / ODC)',
    summary: {
      en: 'Spanning ~443 km across Koh Kong, Preah Sihanouk, Kampot, and Kep, Cambodia’s coastline blends mangrove estuaries, salt pans, seagrass bays, and over 60 offshore islands.',
      km: 'លាតសន្ធឹងប្រវែងប្រហែល ៤៤៣ គ.ម ឆ្លងកាត់ខេត្តកោះកុង ព្រះសីហនុ កំពត និងកែប សម្បូរព្រៃកោងកាង ស្រែអំបិល និងកោះជាង ៦០។',
    },
    environmentalSignificance: {
      en: 'Recognized by the Most Beautiful Bays in the World Club; hosts Peam Krasaop Wildlife Sanctuary mangroves and Kampot seagrass meadows.',
      km: 'ជាសមាជិកក្លឹបឆ្នេរសមុទ្រស្អាតបំផុតលើសកលលោក និងមានព្រៃកោងកាងដ៏ធំនៅពាមក្រសោប។',
    },
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },

  // === NATIONAL PARKS & WILDLIFE SANCTUARIES ===
  {
    id: 'phys-virachey-np',
    name: { en: 'Virachey National Park', km: 'ឧទ្យានជាតិវីរជ័យ' },
    category: 'national-park',
    coordinates: [107.02, 14.22],
    provinceIds: ['ratanakiri', 'stung-treng'],
    areaKm2: 3325,
    establishedYear: 1993,
    summary: {
      en: 'One of Cambodia’s largest and most remote ASEAN Heritage Parks, spanning 3,325 km² of mountainous evergreen forest along the Lao and Vietnamese tri-border in Ratanakiri and Stung Treng.',
      km: 'ឧទ្យានជាតិបេតិកភណ្ឌអាស៊ានដ៏ធំ និងឆ្ងាយដាច់ស្រយាល មានផ្ទៃដី ៣,៣២៥ គ.ម² នៅខេត្តរតនគិរី និងស្ទឹងត្រែង។',
    },
    environmentalSignificance: {
      en: 'Protects highland grasslands (Veal Thom), sun bears, gibbons, clouded leopards, and headwaters of the Sesan and Sekong rivers.',
      km: 'ការពារវាលស្មៅធម្មជាតិវាលធំ សត្វព្រៃកម្រ និងប្រភពទឹកទន្លេសេសាន និងសេកុង។',
    },
    relatedLandmarkIds: ['virachey-national-park'],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-bokor-np',
    name: { en: 'Preah Monivong Bokor National Park', km: 'ឧទ្យានជាតិព្រះមុនីវង្សបូកគោ' },
    category: 'national-park',
    coordinates: [104.04, 10.63],
    provinceIds: ['kampot', 'kampong-speu', 'preah-sihanouk'],
    areaKm2: 1544,
    establishedYear: 1993,
    summary: {
      en: 'An ASEAN Heritage Park covering the misty Elephant Mountains plateau above Kampot, blending montane rainforests, Popokvil waterfalls, and historic 1920s highland heritage buildings.',
      km: 'ឧទ្យានជាតិបេតិកភណ្ឌអាស៊ានលើខ្ពង់រាបជួរភ្នំដំរី មានព្រៃពពក ទឹកជ្រោះពពកវិល និងសំណង់ប្រវត្តិសាស្ត្រទសវត្សរ៍ឆ្នាំ ១៩២០។',
    },
    environmentalSignificance: {
      en: 'Forms the southern anchor of the Cardamom–Elephant forest corridor and protects sensitive coastal watersheds.',
      km: 'ជាតំបន់ការពារព្រៃឈើ និងប្រភពទឹកឆ្នេរសមុទ្រដ៏សំខាន់។',
    },
    relatedLandmarkIds: ['bokor-mountain'],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-southern-cardamom-np',
    name: { en: 'Southern Cardamom National Park', km: 'ឧទ្យានជាតិជួរភ្នំក្រវាញខាងត្បូង' },
    category: 'national-park',
    coordinates: [103.58, 11.48],
    provinceIds: ['koh-kong', 'kampong-speu', 'preah-sihanouk', 'pursat'],
    areaKm2: 4104,
    establishedYear: 2016,
    summary: {
      en: 'Established in 2016 across 4,104 km² of dense lowland and montane rainforest, connecting Botum Sakor to the Central Cardamom Mountains in a vast conservation corridor.',
      km: 'បង្កើតឡើងក្នុងឆ្នាំ ២០១៦ មានផ្ទៃដី ៤,១០៤ គ.ម² តភ្ជាប់ព្រៃធម្មជាតិដ៏ធំនៅភាគនិរតីកម្ពុជា។',
    },
    environmentalSignificance: {
      en: 'Critical carbon sink and habitat for Asian elephants, pileated gibbons, and coastal river terrapins (Batagur affinis).',
      km: 'ជាឃ្លាំងស្តុកកាបូនដ៏ធំ និងជម្រកដំរីអាស៊ី ទោចម្កុដ និងអណ្ដើកហ្លួង។',
    },
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-prey-lang-ws',
    name: { en: 'Prey Lang Wildlife Sanctuary', km: 'ដែនជម្រកសត្វព្រៃព្រៃឡង់' },
    category: 'wildlife-sanctuary',
    coordinates: [105.55, 13.08],
    provinceIds: ['kampong-thom', 'preah-vihear', 'stung-treng', 'kratie'],
    areaKm2: 4317,
    establishedYear: 2016,
    summary: {
      en: 'The largest remaining lowland evergreen forest in mainland Southeast Asia, spanning four provinces west of the Mekong and stewarded for generations by Kuy Indigenous communities.',
      km: 'ព្រៃស្រោងវាលទំនាបធំជាងគេបំផុតដែលនៅសេសសល់ក្នុងអាស៊ីអាគ្នេយ៍ដីគោក លាតសន្ធឹងលើខេត្តចំនួន ៤ និងថែរក្សាដោយសហគមន៍កួយ។',
    },
    environmentalSignificance: {
      en: 'Protects ancient resin trees (Dipterocarpus), watersheds draining to both the Mekong and Tonle Sap, and endangered forest wildlife.',
      km: 'ការពារដើមឈើទាលជ័រទឹក អាងទឹកហូរចូលទន្លេមេគង្គ និងបឹងទន្លេសាប និងសត្វព្រៃកម្រ។',
    },
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-keo-seima-ws',
    name: { en: 'Keo Seima Wildlife Sanctuary', km: 'ដែនជម្រកសត្វព្រៃកែវសីមា' },
    category: 'wildlife-sanctuary',
    coordinates: [106.92, 12.24],
    provinceIds: ['mondulkiri', 'kratie'],
    areaKm2: 2927,
    establishedYear: 2016,
    summary: {
      en: 'Transition zone between the Annamite foothills and Cambodia’s eastern plains, renowned globally for primate conservation and community-partnered REDD+ forest protection.',
      km: 'ដែនជម្រកសត្វព្រៃនៅខេត្តមណ្ឌលគិរី និងក្រចេះ ល្បីល្បាញលើសកលលោកដោយការអភិរក្សសត្វស្វាកន្ទុយស និងទោចថ្ពាល់លឿង។',
    },
    environmentalSignificance: {
      en: 'Hosts the world’s largest known populations of black-shanked douc langurs and yellow-cheeked crested gibbons (MoE / WCS).',
      km: 'ជាជម្រកសត្វស្វាកន្ទុយស និងទោចថ្ពាល់លឿងច្រើនជាងគេបំផុតលើពិភពលោក។',
    },
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
    verificationStatus: 'verified',
  },
  {
    id: 'phys-prek-toal',
    name: { en: 'Prek Toal Core Biosphere Reserve', km: 'តំបន់ស្នូលជីវមណ្ឌលព្រែកទាល់' },
    category: 'biosphere-reserve',
    coordinates: [103.66, 13.24],
    provinceIds: ['battambang', 'siem-reap'],
    areaKm2: 213,
    establishedYear: 1997,
    summary: {
      en: 'The flagship waterbird breeding sanctuary of the Tonle Sap Biosphere Reserve, where flooded-forest canopies host colonies of rare storks, pelicans, and darters during the dry season.',
      km: 'តំបន់អភិរក្សសត្វស្លាបទឹកដ៏សំខាន់បំផុតនៃជីវមណ្ឌលបឹងទន្លេសាប ជាកន្លែងពងកូនរបស់សត្វទុង រនាល និងត្រដក់។',
    },
    environmentalSignificance: {
      en: 'Single most important breeding ground in Southeast Asia for globally threatened large waterbirds including the spot-billed pelican and greater adjutant.',
      km: 'ជាទីកន្លែងបន្តពូជសំខាន់ជាងគេនៅអាស៊ីអាគ្នេយ៍សម្រាប់សត្វស្លាបទឹកធំៗដែលជិតផុតពូជ។',
    },
    sourceIds: ['moe-cambodia', 'mrc-mekong'],
    verificationStatus: 'verified',
  },
];

/**
 * Generalized regional-scale geographic centerlines for Cambodia's major waterways
 * for interactive Hydrology & Atlas Layer visualization (orientation scale; not engineering surveys).
 */
export const CAMBODIA_RIVER_GEOMETRIES: RiverGeometryLine[] = [
  {
    id: 'river-mekong',
    nameEn: 'Mekong River',
    nameKm: 'ទន្លេមេគង្គ',
    kind: 'mainstem',
    coordinates: [
      [105.95, 13.94],
      [105.98, 13.78],
      [105.97, 13.53],
      [105.98, 13.22],
      [106.02, 12.92],
      [106.02, 12.61],
      [106.02, 12.48],
      [105.95, 12.22],
      [105.68, 12.09],
      [105.47, 12.00],
      [105.33, 11.86],
      [105.12, 11.74],
      [104.95, 11.57],
      [105.08, 11.42],
      [105.24, 11.27],
      [105.29, 11.08],
      [105.21, 10.90],
    ],
  },
  {
    id: 'river-tonle-sap',
    nameEn: 'Tonle Sap River',
    nameKm: 'ទន្លេសាប',
    kind: 'tributary',
    coordinates: [
      [104.46, 12.46],
      [104.58, 12.33],
      [104.67, 12.25],
      [104.73, 12.05],
      [104.77, 11.87],
      [104.84, 11.72],
      [104.92, 11.62],
      [104.94, 11.56],
    ],
  },
  {
    id: 'river-bassac',
    nameEn: 'Bassac River',
    nameKm: 'ទន្លេបាសាក់',
    kind: 'distributary',
    coordinates: [
      [104.94, 11.56],
      [104.95, 11.48],
      [105.01, 11.34],
      [105.04, 11.17],
      [105.08, 10.98],
      [105.09, 10.89],
    ],
  },
  {
    id: 'river-sekong',
    nameEn: 'Sekong River',
    nameKm: 'ទន្លេសេកុង',
    kind: 'tributary',
    coordinates: [
      [106.40, 14.32],
      [106.34, 14.11],
      [106.27, 13.91],
      [106.16, 13.71],
      [106.03, 13.56],
      [105.97, 13.53],
    ],
  },
  {
    id: 'river-sesan',
    nameEn: 'Sesan River',
    nameKm: 'ទន្លេសេសាន',
    kind: 'tributary',
    coordinates: [
      [107.45, 13.94],
      [107.22, 13.96],
      [106.97, 13.95],
      [106.74, 13.86],
      [106.51, 13.72],
      [106.28, 13.57],
      [106.05, 13.55],
    ],
  },
  {
    id: 'river-srepok',
    nameEn: 'Srepok River',
    nameKm: 'ទន្លេស្រែពក',
    kind: 'tributary',
    coordinates: [
      [107.52, 12.92],
      [107.28, 13.09],
      [107.01, 13.28],
      [106.75, 13.42],
      [106.49, 13.52],
      [106.28, 13.57],
    ],
  },
  {
    id: 'river-stung-sen',
    nameEn: 'Stung Sen River',
    nameKm: 'ស្ទឹងសែន',
    kind: 'tributary',
    coordinates: [
      [104.88, 14.12],
      [104.96, 13.76],
      [105.05, 13.35],
      [105.00, 12.95],
      [104.89, 12.71],
      [104.64, 12.56],
    ],
  },
  {
    id: 'river-sangkae',
    nameEn: 'Sangkae River',
    nameKm: 'ស្ទឹងសង្កែ',
    kind: 'tributary',
    coordinates: [
      [102.85, 12.66],
      [103.05, 12.88],
      [103.20, 13.10],
      [103.42, 13.21],
      [103.65, 13.23],
    ],
  },
];

/** Generalized dry-season footprint of Tonle Sap Lake for Hydrology overlay */
export const TONLE_SAP_LAKE_POLYGON = {
  type: 'Feature' as const,
  properties: {
    id: 'phys-tonle-sap-lake',
    nameEn: 'Tonle Sap Lake',
    nameKm: 'បឹងទន្លេសាប',
  },
  geometry: {
    type: 'Polygon' as const,
    coordinates: [
      [
        [103.66, 13.25],
        [103.85, 13.24],
        [104.04, 13.13],
        [104.22, 12.98],
        [104.39, 12.81],
        [104.55, 12.65],
        [104.58, 12.50],
        [104.46, 12.42],
        [104.29, 12.51],
        [104.09, 12.66],
        [103.89, 12.82],
        [103.72, 13.00],
        [103.63, 13.15],
        [103.66, 13.25],
      ],
    ],
  },
};

export function buildRiversGeoJson() {
  return {
    type: 'FeatureCollection' as const,
    features: CAMBODIA_RIVER_GEOMETRIES.map((r) => ({
      type: 'Feature' as const,
      geometry: { type: 'LineString' as const, coordinates: r.coordinates },
      properties: {
        id: r.id,
        nameEn: r.nameEn,
        nameKm: r.nameKm,
        kind: r.kind,
      },
    })),
  };
}

export function buildPhysicalFeaturesGeoJson() {
  return {
    type: 'FeatureCollection' as const,
    features: PHYSICAL_FEATURES.map((f) => ({
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: f.coordinates },
      properties: {
        id: f.id,
        nameEn: f.name.en,
        nameKm: f.name.km,
        category: f.category,
        elevationMeters: f.elevationMeters ?? null,
      },
    })),
  };
}

export const PHYSICAL_CATEGORY_META: Record<
  PhysicalFeatureCategory,
  { en: string; km: string; color: string }
> = {
  'mountain-range': { en: 'Mountain Range', km: 'ជួរភ្នំ', color: '#7A5B3A' },
  peak: { en: 'Mountain Peak', km: 'កំពូលភ្នំ', color: '#6E4F2E' },
  plateau: { en: 'Plateau & Highlands', km: 'ខ្ពង់រាប', color: '#8A6C44' },
  river: { en: 'River System', km: 'ទន្លេ និងស្ទឹង', color: '#2B627A' },
  lake: { en: 'Lake', km: 'បឹង', color: '#337591' },
  waterfall: { en: 'Waterfall', km: 'ទឹកជ្រោះ', color: '#3D849E' },
  wetland: { en: 'Ramsar Wetland', km: 'តំបន់ដីសើមរ៉ាមសារ', color: '#2F6F6D' },
  island: { en: 'Island / Archipelago', km: 'កោះ និងប្រជុំកោះ', color: '#2A727A' },
  coast: { en: 'Coastal Region', km: 'តំបន់ឆ្នេរសមុទ្រ', color: '#356E7D' },
  'national-park': { en: 'National Park', km: 'ឧទ្យានជាតិ', color: '#255945' },
  'wildlife-sanctuary': { en: 'Wildlife Sanctuary', km: 'ដែនជម្រកសត្វព្រៃ', color: '#2F6B4E' },
  'biosphere-reserve': { en: 'Biosphere Reserve', km: 'តំបន់ជីវមណ្ឌល', color: '#2A6356' },
};
