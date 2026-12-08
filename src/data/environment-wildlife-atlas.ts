import type { LocalizedText } from '@/schemas/atlas.schema';

export type WildlifeCategory = 'mammal' | 'bird' | 'reptile' | 'freshwater' | 'marine' | 'flora';
export type IucnStatus = 'CR' | 'EN' | 'VU' | 'NT' | 'LC';

export interface WildlifeSpecies {
  id: string;
  commonName: LocalizedText;
  scientificName: string;
  category: WildlifeCategory;
  iucnStatus: IucnStatus;
  iucnAssessmentNote: LocalizedText;
  nationalSymbol?: LocalizedText;
  habitat: LocalizedText;
  distributionRegion: LocalizedText; // Deliberately broad region; never exposes sensitive GPS coordinates
  environmentalSignificance: LocalizedText;
  relatedProvinceIds: string[];
  protectedAreaNames: LocalizedText[];
  sourceIds: string[];
}

export interface ForestCoverBenchmark {
  year: number;
  forestCoverPct: number;
  sourceNote: string;
}

export interface ClimateSeasonRecord {
  id: 'rainy' | 'dry-cool' | 'dry-hot';
  name: LocalizedText;
  months: LocalizedText;
  monsoonWind: LocalizedText;
  tempRangeC: string;
  rainfallShare: LocalizedText;
  hydrologyImpact: LocalizedText;
  agricultureImpact: LocalizedText;
}

export interface AgriculturalCropRecord {
  id: string;
  name: LocalizedText;
  scientificName: string;
  giOrStatus?: LocalizedText;
  summary: LocalizedText;
  keyProvinceIds: string[];
  harvestSeason: LocalizedText;
  referenceNote: LocalizedText;
  sourceIds: string[];
}

export interface TransportCorridorRecord {
  id: string;
  name: LocalizedText;
  mode: 'highway' | 'expressway' | 'railway' | 'airport' | 'port' | 'bridge';
  status: 'operational' | 'historical' | 'planned';
  corridorSummary: LocalizedText;
  historicalContext: LocalizedText;
  connectedProvinceIds: string[];
  coordinates?: [number, number];
  sourceIds: string[];
}

export const IUCN_STATUS_META: Record<IucnStatus, { en: string; km: string; color: string }> = {
  CR: { en: 'Critically Endangered (IUCN)', km: 'ជិតផុតពូជបំផុត (IUCN)', color: '#9e2a2b' },
  EN: { en: 'Endangered (IUCN)', km: 'ជិតផុតពូជ (IUCN)', color: '#c85a17' },
  VU: { en: 'Vulnerable (IUCN)', km: 'ងាយរងគ្រោះ (IUCN)', color: '#b08926' },
  NT: { en: 'Near Threatened (IUCN)', km: 'ជិតរងគ្រោះ (IUCN)', color: '#587b4c' },
  LC: { en: 'Least Concern (IUCN)', km: 'មិនសូវព្រួយបារម្ភ (IUCN)', color: '#2b6b57' },
};

export const CAMBODIA_WILDLIFE: WildlifeSpecies[] = [
  {
    id: 'wildlife-irrawaddy-dolphin',
    commonName: { en: 'Mekong Irrawaddy Dolphin', km: 'ផ្សោតទន្លេមេគង្គ' },
    scientificName: 'Orcaella brevirostris',
    category: 'freshwater',
    iucnStatus: 'EN',
    iucnAssessmentNote: {
      en: 'Globally Endangered; Mekong River freshwater subpopulation assessed as Critically Endangered (~105 individuals estimated by FiA/WWF 2024).',
      km: 'ជិតផុតពូជជាសកល; ក្រុមផ្សោតទឹកសាបទន្លេមេគង្គស្ថិតក្នុងកម្រិតជិតផុតពូជបំផុត (ប្រមាណ ១០៥ ក្បាល តាមការប៉ាន់ស្មាន ២០២៤)។',
    },
    habitat: {
      en: 'Deep alluvial river pools and eddies along the mainstream Mekong between Kratie and Stung Treng.',
      km: 'អន្លង់ទឹកជ្រៅតាមដងទន្លេមេគង្គ ចន្លោះខេត្តក្រចេះ និងស្ទឹងត្រែង។',
    },
    distributionRegion: {
      en: 'Upper Cambodian Mekong corridor (Kratie and Stung Treng provinces).',
      km: 'តាមដងទន្លេមេគង្គភាគលើក្នុងខេត្តក្រចេះ និងស្ទឹងត្រែង។',
    },
    environmentalSignificance: {
      en: 'Flagship indicator species for the ecological health of the Mekong mainstream fishery and freshwater deep-pool habitats.',
      km: 'ជាប្រភេទសត្វសូចនាករដ៏សំខាន់បង្ហាញពីសុខភាពប្រព័ន្ធអេកូឡូស៊ី និងធនធានជលផលទន្លេមេគង្គ។',
    },
    relatedProvinceIds: ['kratie', 'stung-treng'],
    protectedAreaNames: [
      { en: 'Mekong Dolphin Management & Protection Zones', km: 'តំបន់គ្រប់គ្រង និងការពារសត្វផ្សោតទន្លេមេគង្គ' },
    ],
    sourceIds: ['src-mrc', 'src-odc'],
  },
  {
    id: 'wildlife-giant-ibis',
    commonName: { en: 'Giant Ibis', km: 'ត្រយងយក្ស' },
    scientificName: 'Thaumatibis gigantea',
    category: 'bird',
    iucnStatus: 'CR',
    iucnAssessmentNote: {
      en: 'Critically Endangered; northern and eastern Cambodia hold over 95% of the world’s remaining breeding population.',
      km: 'ជិតផុតពូជបំផុត; កម្ពុជាភាគខាងជើង និងខាងកើតជាជម្រកជាង ៩៥% នៃចំនួនត្រយងយក្សដែលនៅសេសសល់លើពិភពលោក។',
    },
    nationalSymbol: { en: 'National Bird of Cambodia', km: 'បក្សីនិមិត្តរូបជាតិកម្ពុជា' },
    habitat: {
      en: 'Deciduous dipterocarp forests interspersed with seasonal forest pools (trapeang) and marshes.',
      km: 'ព្រៃរបោះលាយឡំដោយត្រពាំងទឹកធម្មជាតិ និងវាលសើមតាមរដូវ។',
    },
    distributionRegion: {
      en: 'Northern Plains and Eastern Plains landscapes (Preah Vihear, Stung Treng, Mondulkiri, Ratanakiri).',
      km: 'វាលទំនាបភាគខាងជើង និងភាគខាងកើត (ព្រះវិហារ ស្ទឹងត្រែង មណ្ឌលគិរី រតនគិរី)។',
    },
    environmentalSignificance: {
      en: 'Depends on undisturbed seasonal trapeang wetlands maintained by large grazing mammals, linking bird conservation to dry-forest integrity.',
      km: 'ពឹងផ្អែកលើត្រពាំងព្រៃធម្មជាតិដែលមិនមានការរំខាន តភ្ជាប់ការអភិរក្សបក្សីទៅនឹងប្រព័ន្ធព្រៃរបោះ។',
    },
    relatedProvinceIds: ['preah-vihear', 'stung-treng', 'mondulkiri', 'ratanakiri'],
    protectedAreaNames: [
      { en: 'Kulen Promtep Wildlife Sanctuary', km: 'ដែនជម្រកសត្វព្រៃគូលែនព្រហ្មទេព' },
      { en: 'Chhep–Preah Roka Wildlife Sanctuaries', km: 'ដែនជម្រកសត្វព្រៃឆែប និងព្រះរកា' },
    ],
    sourceIds: ['src-odc', 'src-unesco'],
  },
  {
    id: 'wildlife-asian-elephant',
    commonName: { en: 'Asian Elephant', km: 'ដំរីអាស៊ី' },
    scientificName: 'Elephas maximus',
    category: 'mammal',
    iucnStatus: 'EN',
    iucnAssessmentNote: {
      en: 'Endangered globally; Cambodia hosts an estimated 400–600 wild elephants across two primary forest landscapes.',
      km: 'ជិតផុតពូជជាសកល; កម្ពុជាមានដំរីព្រៃប្រមាណ ៤០០–៦០០ ក្បាលនៅក្នុងតំបន់ព្រៃធំៗពីរ។',
    },
    habitat: {
      en: 'Evergreen hill forests, bamboo groves, riverine corridors, and mosaic dry-forest plains.',
      km: 'ព្រៃស្រោងលើភ្នំ ព្រៃឫស្សី តាមដងស្ទឹង និងព្រៃរបោះ។',
    },
    distributionRegion: {
      en: 'Cardamom Mountains landscape (southwest) and Eastern Plains landscape (Mondulkiri–Ratanakiri).',
      km: 'តំបន់ជួរភ្នំក្រវាញ (និរតី) និងតំបន់វាលទំនាបភាគខាងកើត (មណ្ឌលគិរី–រតនគិរី)។',
    },
    environmentalSignificance: {
      en: 'Keystone megaherbivore that disperses large forest tree seeds and maintains forest clearings and waterholes used by other wildlife.',
      km: 'សត្វសំខាន់ក្នុងការសាបព្រោះគ្រាប់ពូជព្រៃឈើ និងរក្សាប្រភពទឹកធម្មជាតិសម្រាប់សត្វព្រៃដទៃ។',
    },
    relatedProvinceIds: ['koh-kong', 'pursat', 'mondulkiri', 'ratanakiri'],
    protectedAreaNames: [
      { en: 'Southern Cardamom National Park', km: 'ឧទ្យានជាតិជួរភ្នំក្រវាញខាងត្បូង' },
      { en: 'Keo Seima Wildlife Sanctuary', km: 'ដែនជម្រកសត្វព្រៃកែវសីមា' },
    ],
    sourceIds: ['src-odc'],
  },
  {
    id: 'wildlife-banteng',
    commonName: { en: 'Banteng', km: 'ទន្សោង' },
    scientificName: 'Bos javanicus',
    category: 'mammal',
    iucnStatus: 'EN',
    iucnAssessmentNote: {
      en: 'Endangered; eastern Cambodia represents the largest remaining global stronghold for wild banteng.',
      km: 'ជិតផុតពូជ; ភាគខាងកើតកម្ពុជាជាជម្រកដ៏ធំបំផុតលើពិភពលោកសម្រាប់សត្វទន្សោងព្រៃ។',
    },
    habitat: {
      en: 'Open dry dipterocarp savanna forests and semi-evergreen edge habitats.',
      km: 'ព្រៃរបោះធំទូលាយ និងព្រៃពាក់កណ្ដាលស្រោង។',
    },
    distributionRegion: {
      en: 'Eastern Plains (Mondulkiri) and Northern Plains protected sanctuaries.',
      km: 'វាលទំនាបភាគខាងកើត (មណ្ឌលគិរី) និងភាគខាងជើង។',
    },
    environmentalSignificance: {
      en: 'Large wild bovid whose grazing shapes savanna understory structure and sustains apex forest ecosystems.',
      km: 'គោព្រៃធម្មជាតិដែលជួយរក្សាតុល្យភាពវាលស្មៅ និងប្រព័ន្ធអេកូឡូស៊ីព្រៃរបោះ។',
    },
    relatedProvinceIds: ['mondulkiri', 'preah-vihear', 'ratanakiri'],
    protectedAreaNames: [
      { en: 'Srepok & Phnom Prich Wildlife Sanctuaries', km: 'ដែនជម្រកសត្វព្រៃស្រែពក និងភ្នំព្រេច' },
    ],
    sourceIds: ['src-odc'],
  },
  {
    id: 'wildlife-pileated-gibbon',
    commonName: { en: 'Pileated Gibbon', km: 'ទោចមកុដ' },
    scientificName: 'Hylobates pileatus',
    category: 'mammal',
    iucnStatus: 'EN',
    iucnAssessmentNote: {
      en: 'Endangered; restricted to evergreen forests west of the Mekong River in Cambodia, eastern Thailand, and southwestern Laos.',
      km: 'ជិតផុតពូជ; រស់នៅតែក្នុងព្រៃស្រោងខាងលិចទន្លេមេគង្គក្នុងប្រទេសកម្ពុជា ថៃខាងកើត និងឡាវភាគនិរតី។',
    },
    habitat: {
      en: 'Closed-canopy evergreen and semi-evergreen montane forests.',
      km: 'ព្រៃស្រោងក្រាស់ និងព្រៃពាក់កណ្ដាលស្រោងលើភ្នំ។',
    },
    distributionRegion: {
      en: 'Cardamom Mountains, Elephant Mountains (Bokor), and western Siem Reap/Angkor forest remnants.',
      km: 'ជួរភ្នំក្រវាញ ជួរភ្នំដំរី (បូកគោ) និងព្រៃអភិរក្សតំបន់អង្គរ។',
    },
    environmentalSignificance: {
      en: 'Arboreal frugivore whose dawn duet calls indicate intact, continuous forest canopy.',
      km: 'សត្វរស់លើដើមឈើដែលជួយចែកចាយគ្រាប់ផ្លែឈើព្រៃ និងបង្ហាញពីភាពគង់វង្សនៃគម្របព្រៃស្រោង។',
    },
    relatedProvinceIds: ['koh-kong', 'kampot', 'pursat', 'siem-reap'],
    protectedAreaNames: [
      { en: 'Central Cardamom Mountains National Park', km: 'ឧទ្យានជាតិជួរភ្នំក្រវាញកណ្ដាល' },
      { en: 'Preah Monivong Bokor National Park', km: 'ឧទ្យានជាតិព្រះមុនីវង្សបូកគោ' },
    ],
    sourceIds: ['src-odc'],
  },
  {
    id: 'wildlife-siamese-crocodile',
    commonName: { en: 'Siamese Crocodile', km: 'ក្រពើភ្នំ' },
    scientificName: 'Crocodylus siamensis',
    category: 'reptile',
    iucnStatus: 'CR',
    iucnAssessmentNote: {
      en: 'Critically Endangered; the Cardamom Mountains river basins hold the world’s largest known wild breeding population.',
      km: 'ជិតផុតពូជបំផុត; ដងស្ទឹងក្នុងជួរភ្នំក្រវាញជាជម្រកធម្មជាតិដ៏សំខាន់បំផុតលើពិភពលោកសម្រាប់ក្រពើភ្នំ។',
    },
    habitat: {
      en: 'Slow-moving forested upland rivers, oxbow lakes, and seasonal marshes.',
      km: 'ស្ទឹងហូរយឺតក្នុងព្រៃភ្នំ បឹង និងតំបន់ដីសើមតាមរដូវ។',
    },
    distributionRegion: {
      en: 'Remote river valleys of the Cardamom Mountains and select northeastern sanctuaries (exact nesting sites kept confidential for protection).',
      km: 'ជ្រលងស្ទឹងដាច់ស្រយាលនៃជួរភ្នំក្រវាញ និងភាគឦសាន (មិនបង្ហាញកូអរដោណេសំបុកជាក់លាក់ដើម្បីការពារ)។',
    },
    environmentalSignificance: {
      en: 'Apex freshwater predator and subject of successful community-led conservation and head-starting programs in Cambodia.',
      km: 'សត្វស៊ីសាច់កំពូលក្នុងប្រព័ន្ធទឹកសាប និងជាគំរូជោគជ័យនៃការអភិរក្សដោយសហគមន៍មូលដ្ឋាន។',
    },
    relatedProvinceIds: ['koh-kong', 'pursat'],
    protectedAreaNames: [
      { en: 'Cardamom Mountains Protected Landscape', km: 'តំបន់ការពារជួរភ្នំក្រវាញ' },
    ],
    sourceIds: ['src-odc'],
  },
  {
    id: 'wildlife-royal-turtle',
    commonName: { en: 'Southern River Terrapin (Royal Turtle)', km: 'អណ្ដើកហ្លួង' },
    scientificName: 'Batagur affinis',
    category: 'reptile',
    iucnStatus: 'CR',
    iucnAssessmentNote: {
      en: 'Critically Endangered; rediscovered in Cambodia’s Sre Ambel River system in 2000 after being feared locally extinct.',
      km: 'ជិតផុតពូជបំផុត; ត្រូវបានរកឃើញឡើងវិញនៅប្រព័ន្ធព្រែកស្រែអំបិលក្នុងឆ្នាំ ២០០០។',
    },
    nationalSymbol: { en: 'National Reptile of Cambodia', km: 'ល្មូននិមិត្តរូបជាតិកម្ពុជា' },
    habitat: {
      en: 'Tidal brackish estuaries, mangrove fringes, and sandy riverbanks.',
      km: 'ព្រែកទឹកភ្លាវ ព្រៃកោងកាង និងច្រាំងខ្សាច់តាមដងព្រែក។',
    },
    distributionRegion: {
      en: 'Coastal estuary systems of Koh Kong and Preah Sihanouk provinces.',
      km: 'ប្រព័ន្ធព្រែកតំបន់ឆ្នេរនៃខេត្តកោះកុង និងព្រះសីហនុ។',
    },
    environmentalSignificance: {
      en: 'Historically protected by Cambodian royalty as an emblem of coastal estuarine biodiversity.',
      km: 'ត្រូវបានការពារតាំងពីសម័យបុរាណ និងជានិមិត្តរូបជីវចម្រុះតំបន់ឆ្នេរសមុទ្រកម្ពុជា។',
    },
    relatedProvinceIds: ['koh-kong', 'preah-sihanouk'],
    protectedAreaNames: [
      { en: 'Sre Ambel River System Conservation Area', km: 'តំបន់អភិរក្សប្រព័ន្ធព្រែកស្រែអំបិល' },
    ],
    sourceIds: ['src-odc'],
  },
  {
    id: 'wildlife-mekong-giant-catfish',
    commonName: { en: 'Mekong Giant Catfish', km: 'ត្រីរាជ' },
    scientificName: 'Pangasianodon gigas',
    category: 'freshwater',
    iucnStatus: 'CR',
    iucnAssessmentNote: {
      en: 'Critically Endangered; among the largest freshwater fish species on Earth, capable of exceeding 2.5 meters in length.',
      km: 'ជិតផុតពូជបំផុត; ជាប្រភេទត្រីទឹកសាបធំជាងគេបំផុតមួយលើពិភពលោក អាចមានប្រវែងលើសពី ២,៥ ម៉ែត្រ។',
    },
    habitat: {
      en: 'Large turbid rivers and seasonally inundated floodplain lakes of the Lower Mekong Basin.',
      km: 'ទន្លេធំៗ និងបឹងវាលទំនាបលិចទឹកនៃអាងទន្លេមេគង្គក្រោម។',
    },
    distributionRegion: {
      en: 'Tonle Sap Lake, Tonle Sap River, and Mekong mainstream migratory corridor.',
      km: 'បឹងទន្លេសាប ទន្លេសាប និងផ្លូវបម្លាស់ទីតាមដងទន្លេមេគង្គ។',
    },
    environmentalSignificance: {
      en: 'Migratory flagship highlighting the vital need for unimpeded river connectivity between Tonle Sap floodplains and upstream Mekong spawning grounds.',
      km: 'បង្ហាញពីសារៈសំខាន់នៃការតភ្ជាប់ផ្លូវទឹកធម្មជាតិរវាងបឹងទន្លេសាប និងទន្លេមេគង្គភាគលើ។',
    },
    relatedProvinceIds: ['siem-reap', 'kampong-chhnang', 'phnom-penh', 'kratie'],
    protectedAreaNames: [
      { en: 'Tonle Sap Biosphere Reserve', km: 'តំបន់ជីវមណ្ឌលបឹងទន្លេសាប' },
    ],
    sourceIds: ['src-mrc'],
  },
  {
    id: 'wildlife-sarus-crane',
    commonName: { en: 'Eastern Sarus Crane', km: 'សត្វក្រៀល' },
    scientificName: 'Antigone antigone sharpii',
    category: 'bird',
    iucnStatus: 'VU',
    iucnAssessmentNote: {
      en: 'Vulnerable globally; the Southeast Asian subspecies migrates between northern Cambodian breeding wetlands and Lower Mekong dry-season grasslands.',
      km: 'ងាយរងគ្រោះជាសកល; ធ្វើបម្លាស់ទីតាមរដូវរវាងដីសើមភាគខាងជើង និងវាលស្មៅភាគខាងត្បូងកម្ពុជា។',
    },
    habitat: {
      en: 'Seasonally inundated sedge meadows (Eleocharis) and open forest wetlands.',
      km: 'វាលដីសើមលិចទឹកតាមរដូវ និងវាលស្មៅផ្លុង។',
    },
    distributionRegion: {
      en: 'Anlung Pring (Kampot), Boeung Prek Lapouv (Takeo), Ang Trapeang Thmor (Banteay Meanchey), and Northern Plains.',
      km: 'អន្លង់ព្រីង (កំពត) បឹងព្រែកល្ពៅ (តាកែវ) អាងត្រពាំងថ្ម (បន្ទាយមានជ័យ) និងភាគខាងជើង។',
    },
    environmentalSignificance: {
      en: 'World’s tallest flying bird; its annual migrations link Cambodia’s northern dry forests with southern floodplain wetlands.',
      km: 'ជាសត្វបក្សីហើរបានខ្ពស់ជាងគេលើពិភពលោក ភ្ជាប់ប្រព័ន្ធដីសើមភាគខាងជើង និងភាគខាងត្បូងកម្ពុជា។',
    },
    relatedProvinceIds: ['kampot', 'takeo', 'banteay-meanchey', 'preah-vihear'],
    protectedAreaNames: [
      { en: 'Anlung Pring Protected Landscape', km: 'តំបន់ការពារទេសភាពអន្លង់ព្រីង' },
      { en: 'Ang Trapeang Thmor Protected Landscape', km: 'តំបន់ការពារទេសភាពអាងត្រពាំងថ្ម' },
    ],
    sourceIds: ['src-odc'],
  },
  {
    id: 'wildlife-dugong',
    commonName: { en: 'Dugong', km: 'ជ្រូកទឹកសមុទ្រ' },
    scientificName: 'Dugong dugon',
    category: 'marine',
    iucnStatus: 'VU',
    iucnAssessmentNote: {
      en: 'Vulnerable globally; rare marine mammal dependent on shallow coastal seagrass meadows in the Gulf of Thailand.',
      km: 'ងាយរងគ្រោះជាសកល; ថនិកសត្វសមុទ្រកម្រដែលពឹងផ្អែកលើវាលស្មៅសមុទ្រទឹករាក់ក្នុងឈូងសមុទ្រថៃ។',
    },
    habitat: {
      en: 'Shallow, sheltered coastal seagrass meadows around Kampot, Kep, and offshore archipelagos.',
      km: 'វាលស្មៅសមុទ្រទឹករាក់ជុំវិញតំបន់ឆ្នេរកំពត កែប និងកោះនានា។',
    },
    distributionRegion: {
      en: 'Cambodian coastal marine waters (Kampot, Kep, Preah Sihanouk, Koh Kong).',
      km: 'ដែនសមុទ្រតំបន់ឆ្នេរកម្ពុជា (កំពត កែប ព្រះសីហនុ កោះកុង)។',
    },
    environmentalSignificance: {
      en: 'Marine herbivore whose grazing maintains productive seagrass ecosystems that also serve as nurseries for coastal fisheries.',
      km: 'ជួយរក្សាប្រព័ន្ធវាលស្មៅសមុទ្រដែលជាជម្រកបង្កើតកូនត្រី និងជីវចម្រុះសមុទ្រ។',
    },
    relatedProvinceIds: ['kampot', 'kep', 'preah-sihanouk', 'koh-kong'],
    protectedAreaNames: [
      { en: 'Kep Marine Fisheries Management Area', km: 'តំបន់គ្រប់គ្រងជលផលសមុទ្រកែប' },
      { en: 'Koh Rong Marine National Park', km: 'ឧទ្យានជាតិសមុទ្រកោះរ៉ុង' },
    ],
    sourceIds: ['src-odc'],
  },
];

export const CAMBODIA_FOREST_BENCHMARKS: ForestCoverBenchmark[] = [
  { year: 1990, forestCoverPct: 62.6, sourceNote: 'FAO FRA / ODC historical baseline' },
  { year: 2000, forestCoverPct: 61.1, sourceNote: 'FAO Global Forest Resources Assessment' },
  { year: 2010, forestCoverPct: 57.2, sourceNote: 'MoE / FAO FRA' },
  { year: 2016, forestCoverPct: 48.1, sourceNote: 'Ministry of Environment Land Cover Assessment (2016)' },
  { year: 2020, forestCoverPct: 45.7, sourceNote: 'FAO Global Forest Resources Assessment (2020)' },
];

export const CAMBODIA_CLIMATE_SEASONS: ClimateSeasonRecord[] = [
  {
    id: 'rainy',
    name: { en: 'Southwest Monsoon (Rainy Season)', km: 'រដូវវស្សា (ខ្យល់មូសុងនិរតី)' },
    months: { en: 'May – October', km: 'ឧសភា – តុលា' },
    monsoonWind: { en: 'Moist southwest winds from the Gulf of Thailand', km: 'ខ្យល់សើមបក់ពីទិសនិរតីនៃឈូងសមុទ្រ' },
    tempRangeC: '24°C – 33°C',
    rainfallShare: { en: '~75–80% of annual rainfall', km: 'ប្រមាណ ៧៥–៨០% នៃទឹកភ្លៀងប្រចាំឆ្នាំ' },
    hydrologyImpact: {
      en: 'Mekong river levels surge, pushing water northward up the Tonle Sap River and expanding Tonle Sap Lake four- to fivefold.',
      km: 'ទឹកទន្លេមេគង្គឡើងខ្ពស់ រុញទឹកហូរច្រាសចូលបឹងទន្លេសាប ធ្វើឱ្យផ្ទៃបឹងរីកធំឡើង ៤ ទៅ ៥ ដង។',
    },
    agricultureImpact: {
      en: 'Primary rain-fed lowland wet-season rice cultivation across central plains and Tonle Sap basin.',
      km: 'ជារដូវធ្វើស្រែវស្សាចម្បងនៅតាមវាលទំនាបកណ្ដាល និងជុំវិញបឹងទន្លេសាប។',
    },
  },
  {
    id: 'dry-cool',
    name: { en: 'Northeast Monsoon (Cool Dry Season)', km: 'រដូវប្រាំងត្រជាក់ (ខ្យល់មូសុងឦសាន)' },
    months: { en: 'November – February', km: 'វិច្ឆិកា – កុម្ភៈ' },
    monsoonWind: { en: 'Cooler dry northeast air masses', km: 'ខ្យល់ស្ងួតត្រជាក់បក់ពីទិសឦសាន' },
    tempRangeC: '19°C – 31°C (cooler in highlands)',
    rainfallShare: { en: 'Low rainfall; clear skies', km: 'ភ្លៀងតិចតួច មេឃស្រឡះ' },
    hydrologyImpact: {
      en: 'Tonle Sap River reverses direction southward back into the Mekong at Chaktomuk; floodplains drain fertile silt.',
      km: 'ទន្លេសាបហូរត្រឡប់ចុះមកទន្លេមេគង្គវិញនៅចតុមុខ បន្សល់ទុកដីល្បាប់មានជីជាតិ។',
    },
    agricultureImpact: {
      en: 'Main wet-season rice harvest, dry-season recession rice, and Kampot pepper harvest preparation.',
      km: 'រដូវច្រូតកាត់ស្រូវវស្សា ដាំស្រូវប្រាំង និងត្រៀមប្រមូលផលម្រេចកំពត។',
    },
  },
  {
    id: 'dry-hot',
    name: { en: 'Pre-Monsoon Hot Dry Season', km: 'រដូវប្រាំងក្ដៅ (មុនរដូវភ្លៀង)' },
    months: { en: 'March – April', km: 'មីនា – មេសា' },
    monsoonWind: { en: 'Calm transitional winds before monsoon onset', km: 'ខ្យល់ស្ងប់ក្នុងអន្តរកាលមុនរដូវវស្សា' },
    tempRangeC: '26°C – 38°C',
    rainfallShare: { en: 'Minimal rainfall; occasional late-April storms', km: 'ភ្លៀងតិចបំផុត មានភ្លៀងកក់ខែចុងខែមេសា' },
    hydrologyImpact: {
      en: 'Tonle Sap Lake recedes to ~2,700 km² and ~1–2 m depth; highland waterfalls reach seasonal lows.',
      km: 'បឹងទន្លេសាបស្រកមកនៅប្រមាណ ២,៧០០ គ.ម² និងជម្រៅ ១–២ ម៉ែត្រ។',
    },
    agricultureImpact: {
      en: 'Post-harvest season coinciding with Khmer New Year (Chaul Chnam Thmey) and mango/cashew harvests.',
      km: 'រដូវទំនេរក្រោយច្រូតកាត់ ចំពិធីបុណ្យចូលឆ្នាំខ្មែរ និងរដូវប្រមូលផលស្វាយ និងស្វាយចន្ទី។',
    },
  },
];

export const CAMBODIA_AGRICULTURE: AgriculturalCropRecord[] = [
  {
    id: 'agri-rice',
    name: { en: 'Fragrant & Lowland Rice (Phka Rumduol)', km: 'ស្រូវ និងអង្ករក្រអូប (ផ្ការំដួល)' },
    scientificName: 'Oryza sativa',
    giOrStatus: { en: 'Multiple-time World’s Best Rice winner', km: 'អង្ករល្អដាច់គេលើពិភពលោកច្រើនសម័យ' },
    summary: {
      en: 'Foundation of Cambodian agriculture, cultivated across alluvial floodplains of the Tonle Sap and Lower Mekong basins.',
      km: 'ជាដំណាំមូលដ្ឋាននៃកសិកម្មកម្ពុជា ដាំដុះពាសពេញវាលទំនាបលិចទឹកបឹងទន្លេសាប និងមេគង្គក្រោម។',
    },
    keyProvinceIds: ['battambang', 'prey-veng', 'takeo', 'banteay-meanchey', 'kampong-thom', 'pursat'],
    harvestSeason: { en: 'Nov – Jan (wet season); Mar – May (dry recession)', km: 'វិច្ឆិកា – មករា (វស្សា); មីនា – ឧសភា (ប្រាំង)' },
    referenceNote: { en: 'MAFF / FAO national crop geography', km: 'ភូមិសាស្ត្រដំណាំជាតិ ក្រសួងកសិកម្ម / FAO' },
    sourceIds: ['src-odc'],
  },
  {
    id: 'agri-kampot-pepper',
    name: { en: 'Kampot Pepper', km: 'ម្រេចកំពត' },
    scientificName: 'Piper nigrum',
    giOrStatus: { en: 'Protected Geographical Indication (PGI — Cambodia 2010, EU 2016)', km: 'ម៉ាកសម្គាល់ភូមិសាស្ត្រ (GI កម្ពុជា ២០១០, សហភាពអឺរ៉ុប ២០១៦)' },
    summary: {
      en: 'Cultivated on mineral-rich quartz-foothill soils exposed to coastal breezes between the Elephant Mountains and the Gulf of Thailand.',
      km: 'ដាំដុះលើដីជើងភ្នំសម្បូរសារធាតុរ៉ែ ទទួលខ្យល់សមុទ្រចន្លោះជួរភ្នំដំរី និងឈូងសមុទ្រ។',
    },
    keyProvinceIds: ['kampot', 'kep'],
    harvestSeason: { en: 'February – May (green, black, red & white harvests)', km: 'កុម្ភៈ – ឧសភា (ម្រេចខ្ចី ខ្មៅ ក្រហម និងស)' },
    referenceNote: { en: 'Kampot Pepper Promotion Association (KPPA) GI zone', km: 'តំបន់ភូមិសាស្ត្រសមាគមលើកកម្ពស់ម្រេចកំពត' },
    sourceIds: ['src-odc'],
  },
  {
    id: 'agri-cashew',
    name: { en: 'Cashew Nuts', km: 'ស្វាយចន្ទី' },
    scientificName: 'Anacardium occidentale',
    summary: {
      en: 'Rapidly expanded upland cash crop thriving on well-drained red basaltic and sandy-loam soils across central and northeastern provinces.',
      km: 'ដំណាំឧស្សាហកម្មសំខាន់លូតលាស់ល្អលើដីក្រហម និងដីខ្ពង់រាបនៃខេត្តភាគកណ្ដាល និងឦសាន។',
    },
    keyProvinceIds: ['kampong-thom', 'ratanakiri', 'kratie', 'kampong-cham', 'stung-treng'],
    harvestSeason: { en: 'February – May', km: 'កុម្ភៈ – ឧសភា' },
    referenceNote: { en: 'MAFF agricultural land-use records', km: 'ទិន្នន័យប្រើប្រាស់ដីកសិកម្ម ក្រសួងកសិកម្ម' },
    sourceIds: ['src-odc'],
  },
  {
    id: 'agri-rubber',
    name: { en: 'Natural Rubber', km: 'កៅស៊ូធម្មជាតិ' },
    scientificName: 'Hevea brasiliensis',
    summary: {
      en: 'Grown predominantly on fertile red basaltic plateaus (terre rouge) introduced in the early 20th century and expanded across eastern Cambodia.',
      km: 'ដាំដុះជាចម្បងលើដីក្រហមមានជីជាតិ (បាសាល់) តាំងពីដើមសតវត្សទី២០ នៅភាគខាងកើតកម្ពុជា។',
    },
    keyProvinceIds: ['tboung-khmum', 'kampong-cham', 'kratie', 'mondulkiri', 'ratanakiri'],
    harvestSeason: { en: 'Tapping April – January (resting during dry leaf-fall)', km: 'ចៀរជ័រ មេសា – មករា' },
    referenceNote: { en: 'General Directorate of Rubber / ODC', km: 'អគ្គនាយកដ្ឋានកៅស៊ូ / ODC' },
    sourceIds: ['src-odc'],
  },
  {
    id: 'agri-cassava',
    name: { en: 'Cassava', km: 'ដំឡូងមី' },
    scientificName: 'Manihot esculenta',
    summary: {
      en: 'Cambodia’s second-largest crop by cultivated area, concentrated in western and northeastern upland provinces.',
      km: 'ជាដំណាំធំទីពីរតាមផ្ទៃដីដាំដុះ ប្រមូលផ្ដុំនៅខេត្តភាគពាយ័ព្យ និងឦសាន។',
    },
    keyProvinceIds: ['battambang', 'pailin', 'banteay-meanchey', 'tboung-khmum', 'kratie'],
    harvestSeason: { en: 'November – March', km: 'វិច្ឆិកា – មីនា' },
    referenceNote: { en: 'MAFF / FAOSTAT crop geography', km: 'ក្រសួងកសិកម្ម / FAOSTAT' },
    sourceIds: ['src-odc'],
  },
  {
    id: 'agri-mango-palm',
    name: { en: 'Keo Romeat Mango & Kampong Speu Palm Sugar', km: 'ស្វាយកែវរមៀត និងស្ករត្នោតកំពង់ស្ពឺ' },
    scientificName: 'Mangifera indica · Borassus flabellifer',
    giOrStatus: { en: 'Kampong Speu Palm Sugar — Protected Geographical Indication (EU PGI 2019)', km: 'ស្ករត្នោតកំពង់ស្ពឺ — ម៉ាកសម្គាល់ភូមិសាស្ត្រ (EU PGI ២០១៩)' },
    summary: {
      en: 'Traditional sugar palm groves define the rural skyline of Kampong Speu and Takeo, alongside extensive Keo Romeat mango orchards.',
      km: 'ដើមត្នោតជាអត្តសញ្ញាណជនបទនៃខេត្តកំពង់ស្ពឺ និងតាកែវ រួមជាមួយចម្ការស្វាយកែវរមៀតដ៏ធំទូលាយ។',
    },
    keyProvinceIds: ['kampong-speu', 'takeo', 'kampot', 'kandal'],
    harvestSeason: { en: 'December – May', km: 'ធ្នូ – ឧសភា' },
    referenceNote: { en: 'Ministry of Commerce GI Registry', km: 'បញ្ជីម៉ាកសម្គាល់ភូមិសាស្ត្រ ក្រសួងពាណិជ្ជកម្ម' },
    sourceIds: ['src-odc'],
  },
];

export const CAMBODIA_TRANSPORT_CORRIDORS: TransportCorridorRecord[] = [
  {
    id: 'trans-nr1-neak-loeung',
    name: { en: 'National Road 1 & Tsubasa (Neak Loeung) Bridge', km: 'ផ្លូវជាតិលេខ១ និងស្ពានត្សឹបាសា (អ្នកលឿង)' },
    mode: 'highway',
    status: 'operational',
    corridorSummary: {
      en: 'Primary southeastern corridor connecting Phnom Penh across the Mekong River via the 2,215 m cable-stayed Tsubasa Bridge through Prey Veng and Svay Rieng to Bavet.',
      km: 'ផ្លូវជាតិភាគអាគ្នេយ៍តភ្ជាប់ភ្នំពេញឆ្លងទន្លេមេគង្គតាមស្ពានអ្នកលឿង (២,២១៥ ម៉ែត្រ) ទៅព្រៃវែង និងស្វាយរៀង។',
    },
    historicalContext: {
      en: 'Replaced the historic Neak Loeung ferry crossing in April 2015, completing an unbroken overland Mekong link along Asian Highway 1.',
      km: 'បានជំនួសសាឡាងអ្នកលឿងក្នុងខែមេសា ឆ្នាំ២០១៥ ភ្ជាប់ផ្លូវគមនាគមន៍អាស៊ីលេខ១។',
    },
    connectedProvinceIds: ['phnom-penh', 'kandal', 'prey-veng', 'svay-rieng'],
    coordinates: [105.2804, 11.2587],
    sourceIds: ['src-odc'],
  },
  {
    id: 'trans-pp-shv-expressway',
    name: { en: 'Phnom Penh – Sihanoukville Expressway (E4)', km: 'ផ្លូវល្បឿនលឿន ភ្នំពេញ – ព្រះសីហនុ' },
    mode: 'expressway',
    status: 'operational',
    corridorSummary: {
      en: 'Cambodia’s first divided expressway (187 km), running parallel to National Road 4 from Phnom Penh through Kampong Speu and Koh Kong to the deep-sea port of Preah Sihanouk.',
      km: 'ផ្លូវល្បឿនលឿនដំបូងរបស់កម្ពុជា (១៨៧ គ.ម) តភ្ជាប់ភ្នំពេញ ឆ្លងកាត់កំពង់ស្ពឺ កោះកុង ទៅកំពង់ផែទឹកជ្រៅព្រះសីហនុ។',
    },
    historicalContext: {
      en: 'Opened in October 2022, complementing the historic 1959 National Road 4 freight artery.',
      km: 'បើកដំណើរការក្នុងខែតុលា ឆ្នាំ២០២២ បំពេញបន្ថែមលើផ្លូវជាតិលេខ៤។',
    },
    connectedProvinceIds: ['phnom-penh', 'kandal', 'kampong-speu', 'koh-kong', 'preah-sihanouk'],
    coordinates: [104.22, 11.32],
    sourceIds: ['src-odc'],
  },
  {
    id: 'trans-nr5-nr6-tonle-sap-ring',
    name: { en: 'Tonle Sap Ring Corridors (NR5 & NR6)', km: 'ខ្សែផ្លូវជាតិលេខ៥ និងលេខ៦ ជុំវិញបឹងទន្លេសាប' },
    mode: 'highway',
    status: 'operational',
    corridorSummary: {
      en: 'NR5 traces the southwestern Tonle Sap plain (Kampong Chhnang, Pursat, Battambang, Poipet), while NR6 links Phnom Penh via Kampong Thom to Siem Reap and Sisophon.',
      km: 'ផ្លូវជាតិលេខ៥ រត់តាមប៉ែកខាងត្បូងបឹងទន្លេសាប រីឯផ្លូវជាតិលេខ៦ តភ្ជាប់ភ្នំពេញ កំពង់ធំ សៀមរាប និងសិរីសោភ័ណ។',
    },
    historicalContext: {
      en: 'Follows ancient lowland settlement routes encircling the seasonal Tonle Sap floodplain.',
      km: 'រត់តាមបណ្តោយផ្លូវប្រវត្តិសាស្ត្រព័ទ្ធជុំវិញតំបន់វាលទំនាបបឹងទន្លេសាប។',
    },
    connectedProvinceIds: ['phnom-penh', 'kampong-chhnang', 'pursat', 'battambang', 'banteay-meanchey', 'siem-reap', 'kampong-thom'],
    coordinates: [103.85, 13.36],
    sourceIds: ['src-odc'],
  },
  {
    id: 'trans-royal-railway',
    name: { en: 'Royal Railway Network (Northern & Southern Meter-Gauge Lines)', km: 'បណ្ដាញផ្លូវដែកកម្ពុជា (ខ្សែខាងជើង និងខាងត្បូង)' },
    mode: 'railway',
    status: 'operational',
    corridorSummary: {
      en: 'Two historic meter-gauge lines radiating from Phnom Penh: the 386 km Northern Line (Pursat, Battambang, Poipet) and 264 km Southern Line (Takeo, Kampot, Sihanoukville).',
      km: 'ខ្សែផ្លូវដែកប្រវត្តិសាស្ត្រពីរខ្សែចេញពីភ្នំពេញ៖ ខ្សែខាងជើង (៣៨៦ គ.ម ទៅប៉ោយប៉ែត) និងខ្សែខាងត្បូង (២៦៤ គ.ម ទៅព្រះសីហនុ)។',
    },
    historicalContext: {
      en: 'Northern Line originally built 1930–1942; Southern Line opened in 1969; rehabilitated for freight and passenger operations after 2010.',
      km: 'ខ្សែខាងជើងសាងសង់ឆ្នាំ ១៩៣០–១៩៤២ និងខ្សែខាងត្បូងបើកឆ្នាំ ១៩៦៩ ហើយត្រូវបានជួសជុលដំណើរការឡើងវិញក្រោយឆ្នាំ ២០១០។',
    },
    connectedProvinceIds: ['phnom-penh', 'takeo', 'kampot', 'preah-sihanouk', 'pursat', 'battambang', 'banteay-meanchey'],
    coordinates: [104.916, 11.573],
    sourceIds: ['src-odc'],
  },
  {
    id: 'trans-sihanoukville-port',
    name: { en: 'Sihanoukville Autonomous Port (PAS)', km: 'កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ' },
    mode: 'port',
    status: 'operational',
    corridorSummary: {
      en: 'Cambodia’s sole deep-water maritime container port on the Gulf of Thailand, complemented by the inland Mekong river port of Phnom Penh Autonomous Port.',
      km: 'កំពង់ផែសមុទ្រទឹកជ្រៅតែមួយគត់របស់កម្ពុជានៅឈូងសមុទ្រថៃ គួបផ្សំជាមួយកំពង់ផែទន្លេស្វយ័តភ្នំពេញ។',
    },
    historicalContext: {
      en: 'Constructed between 1955 and 1960 under King Norodom Sihanouk to give independent Cambodia direct maritime trade access.',
      km: 'សាងសង់នៅឆ្នាំ ១៩៥៥–១៩៦០ ដើម្បីឱ្យកម្ពុជាមានច្រកពាណិជ្ជកម្មសមុទ្រផ្ទាល់ខ្លួន។',
    },
    connectedProvinceIds: ['preah-sihanouk'],
    coordinates: [103.505, 10.646],
    sourceIds: ['src-odc'],
  },
  {
    id: 'trans-sai-airport',
    name: { en: 'Siem Reap–Angkor International Airport (SAI)', km: 'អាកាសយានដ្ឋានអន្តរជាតិសៀមរាប-អង្គរ (SAI)' },
    mode: 'airport',
    status: 'operational',
    corridorSummary: {
      en: 'Opened October 2023 in Sotr Nikum district (~45 km east of Siem Reap city), deliberately sited away from the Angkor Archaeological Park to protect temple foundations from aircraft vibration.',
      km: 'បើកដំណើរការខែតុលា ឆ្នាំ២០២៣ នៅស្រុកសូទ្រនិគម ចម្ងាយប្រមាណ ៤៥ គ.ម ខាងកើតក្រុងសៀមរាប ដើម្បីការពារតំបន់បេតិកភណ្ឌអង្គរ។',
    },
    historicalContext: {
      en: 'Replaced the legacy Siem Reap International Airport (REP) situated just 5 km from Angkor Wat.',
      km: 'ជំនួសអាកាសយានដ្ឋានចាស់ដែលស្ថិតនៅជិតប្រាសាទអង្គរវត្ត។',
    },
    connectedProvinceIds: ['siem-reap'],
    coordinates: [104.222, 13.369],
    sourceIds: ['src-odc'],
  },
  {
    id: 'trans-kizuna-bridge',
    name: { en: 'Kizuna Bridge (Kampong Cham Mekong Crossing)', km: 'ស្ពានគីហ្ស៊ូណា (កំពង់ចាម)' },
    mode: 'bridge',
    status: 'operational',
    corridorSummary: {
      en: 'First bridge ever constructed across the Mekong River in Cambodia (1,500 m), linking Kampong Cham to Tboung Khmum and eastern Cambodia along NR7.',
      km: 'ស្ពានដំបូងគេឆ្លងកាត់ទន្លេមេគង្គក្នុងប្រទេសកម្ពុជា (១,៥០០ ម៉ែត្រ) តភ្ជាប់កំពង់ចាមទៅត្បូងឃ្មុំតាមផ្លូវជាតិលេខ៧។',
    },
    historicalContext: {
      en: 'Completed in December 2001 with Japanese grant assistance, transforming overland connectivity to the northeast.',
      km: 'សម្ពោធប្រើប្រាស់ក្នុងខែធ្នូ ឆ្នាំ២០០១ ជួយផ្លាស់ប្តូរការតភ្ជាប់ទៅភូមិភាគឦសាន។',
    },
    connectedProvinceIds: ['kampong-cham', 'tboung-khmum'],
    coordinates: [105.472, 11.987],
    sourceIds: ['src-odc'],
  },
];
