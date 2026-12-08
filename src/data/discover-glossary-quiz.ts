import { EXPANSION_GLOSSARY_TERMS } from '@/data/glossary-expansion';
import { EXPANSION_QUIZ_QUESTIONS } from '@/data/quiz-expansion';
import type { CuratedCollection, GlossaryTerm, QuizQuestion } from '@/schemas/experiences.schema';

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    id: 'unesco-jewels',
    title: { en: 'UNESCO World Heritage & Tentative Treasures', km: 'បេតិកភណ្ឌពិភពលោក UNESCO និងបញ្ជីត្រៀម' },
    description: {
      en: 'Cambodia’s four inscribed World Heritage monuments alongside extraordinary tentative-list sanctuaries from Banteay Chhmar to Phnom Da.',
      km: 'បេតិកភណ្ឌពិភពលោក UNESCO ទាំងបួន រួមជាមួយប្រាសាទសំខាន់ៗក្នុងបញ្ជីត្រៀម។',
    },
    coverLandmarkId: 'angkor-wat',
    landmarkIds: ['angkor-wat', 'preah-vihear-temple', 'sambor-prei-kuk', 'koh-ker', 'banteay-chhmar', 'phnom-da', 'beng-mealea'],
  },
  {
    id: 'temples-beyond-angkor',
    title: { en: 'Ancient Temples Beyond Angkor', km: 'ប្រាសាទបុរាណក្រៅតំបន់អង្គរ' },
    description: {
      en: 'Venture outside Siem Reap to explore hilltop, cavern, brick, and forest sanctuaries across seven other Cambodian provinces.',
      km: 'ស្វែងយល់ពីប្រាសាទបុរាណលើភ្នំ ក្នុងល្អាង និងក្នុងព្រៃនៅតាមបណ្តាខេត្តដទៃទៀត។',
    },
    coverLandmarkId: 'preah-vihear-temple',
    landmarkIds: ['preah-vihear-temple', 'koh-ker', 'sambor-prei-kuk', 'banteay-chhmar', 'phnom-chisor', 'phnom-banan', 'wat-nokor', 'phnom-hanchey', 'preah-khan-kompong-svay'],
  },
  {
    id: 'mountain-highland-escapes',
    title: { en: 'Mountain Peaks & Highland Sanctuaries', km: 'ជួរភ្នំ និងខ្ពង់រាបធម្មជាតិ' },
    description: {
      en: 'Cool pine plateaus, volcanic crater lakes, and cloud-forest peaks from Phnom Aural (1,813 m) to Mondulkiri and Ratanakiri.',
      km: 'ខ្ពង់រាបព្រៃស្រល់ បឹងភ្នំភ្លើង និងកំពូលភ្នំខ្ពស់ៗពីភ្នំឱរ៉ាល់ដល់មណ្ឌលគិរី និងរតនគិរី។',
    },
    coverLandmarkId: 'bokor-mountain',
    landmarkIds: ['phnom-aural', 'phnom-samkos', 'bokor-mountain', 'kirirom-national-park', 'mondulkiri-highlands', 'yeak-laom-lake', 'virachey-national-park'],
  },
  {
    id: 'waterways-and-wildlife',
    title: { en: 'Mekong, Tonle Sap & Rare Wildlife', km: 'ទន្លេមេគង្គ ទន្លេសាប និងសត្វព្រៃកម្រ' },
    description: {
      en: 'Discover Irrawaddy dolphins, Sarus cranes, Tonle Sap rookeries, flooded forests, and community sanctuaries.',
      km: 'ស្វែងយល់ពីផ្សោតមេគង្គ សត្វក្រៀល សត្វស្លាបព្រែកទាល់ ព្រៃលិចទឹក និងដែនជម្រកសត្វព្រៃ។',
    },
    coverLandmarkId: 'kampi-mekong-dolphins',
    landmarkIds: ['kampi-mekong-dolphins', 'mekong-stung-treng', 'tonle-sap', 'prek-toal', 'trapeang-thma', 'keo-seima', 'phnom-tamao'],
  },
  {
    id: 'islands-and-coast',
    title: { en: 'Cambodian Coast, Mangroves & Islands', km: 'ឆ្នេរសមុទ្រ ព្រៃកោងកាង និងកោះ' },
    description: {
      en: 'Turquoise Gulf of Thailand beaches, coastal national parks, and Southeast Asia’s great mangrove estuaries.',
      km: 'ឆ្នេរខ្សាច់សក្បុស ឧទ្យានជាតិឆ្នេរ និងព្រៃកោងកាងដ៏ធំនៅឈូងសមុទ្រថៃ។',
    },
    coverLandmarkId: 'koh-rong',
    landmarkIds: ['koh-rong', 'koh-rong-samloem', 'kep-national-park', 'koh-tonsay', 'ream-national-park', 'peam-krasaop'],
  },
  {
    id: 'waterfalls-of-cambodia',
    title: { en: 'Cascades & Rainforest Waterfalls', km: 'ទឹកជ្រោះធម្មជាតិទូទាំងកម្ពុជា' },
    description: {
      en: 'From Mondulkiri’s three-tiered Bou Sra to Ratanakiri’s basalt curtain at Cha Ong and Cardamom gorges.',
      km: 'ពីទឹកជ្រោះប៊ូស្រា ទឹកជ្រោះចាអុង ភ្នំគូលែន ចំបក់ រហូតដល់ក្បាលឆាយ និងតាតៃ។',
    },
    coverLandmarkId: 'bou-sra-waterfall',
    landmarkIds: ['bou-sra-waterfall', 'cha-ong-waterfall', 'phnom-kulen', 'chambok-waterfalls', 'kbal-chhay', 'tatai-waterfall', 'preah-nimith-waterfall'],
  },
];

const BASE_GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'province',
    term: { en: 'Province (Khaet / ខេត្ត)', km: 'ខេត្ត (Province)' },
    category: 'geography',
    definition: {
      en: 'First-level administrative division of Cambodia (ADM1). Cambodia comprises 24 provinces and 1 capital autonomous municipality (Phnom Penh / រាជធានី).',
      km: 'ដែនដីរដ្ឋបាលថ្នាក់ទី១ របស់កម្ពុជា។ កម្ពុជាមានខេត្តចំនួន ២៤ និងរាជធានីភ្នំពេញ ១ (សរុប ២៥)។',
    },
  },
  {
    id: 'district',
    term: { en: 'District, Municipality & Khan (Srok / Krong / Khan)', km: 'ស្រុក ក្រុង និងខណ្ឌ (ADM2)' },
    category: 'geography',
    definition: {
      en: 'Second-level administrative subdivisions (ADM2). Rural subdivisions are called Srok (ស្រុក), provincial urban towns Krong (ក្រុង), and Phnom Penh sections Khan (ខណ្ឌ).',
      km: 'ដែនដីរដ្ឋបាលថ្នាក់ទី២។ នៅតាមខេត្តហៅថា ស្រុក ឬក្រុង ហើយនៅរាជធានីភ្នំពេញហៅថា ខណ្ឌ។',
    },
  },
  {
    id: 'population-density',
    term: { en: 'Population Density', km: 'ដង់ស៊ីតេប្រជាជន' },
    category: 'geography',
    definition: {
      en: 'Average number of inhabitants per square kilometer (persons/km²), illustrating contrasts between dense Phnom Penh (3,465/km²) and forested Mondulkiri (6.6/km²).',
      km: 'ចំនួនប្រជាជនមធ្យមក្នុងមួយគីឡូម៉ែត្រការ៉េ (នាក់/គ.ម²) ដូចជាភ្នំពេញ (៣,៤៦៥ នាក់/គ.ម²) ធៀបនឹងមណ្ឌលគិរី (៦,៦ នាក់/គ.ម²)។',
    },
  },
  {
    id: 'elevation',
    term: { en: 'Elevation & Digital Elevation Model (DEM)', km: 'កម្ពស់សណ្ឋានដី (Elevation / DEM)' },
    category: 'geography',
    definition: {
      en: 'Height of land above mean sea level in meters. Khmer Map Book renders real 3D terrain and elevation profiles directly from AWS Mapzen Terrarium raster DEM tiles.',
      km: 'កម្ពស់ដីគិតជាម៉ែត្រពីនីវ៉ូទឹកសមុទ្រ។ សៀវភៅផែនទីខ្មែរប្រើទិន្នន័យ DEM ពិតប្រាកដពី AWS Terrarium។',
    },
  },
  {
    id: 'contour',
    term: { en: 'Topographic Contour & Hillshade', km: 'ខ្សែកម្ពស់ និងស្រមោលសណ្ឋានដី' },
    category: 'geography',
    definition: {
      en: 'Cartographic techniques showing terrain slope and mountain ridges; closely spaced contours or deeper hillshade denote steep escarpments like the Dangrek and Cardamom ranges.',
      km: 'បច្ចេកទេសផែនទីបង្ហាញពីភាពចោត និងជួរភ្នំដូចជាជួរភ្នំដងរែក និងជួរភ្នំក្រវាញ។',
    },
  },
  {
    id: 'lat-lng',
    term: { en: 'Latitude & Longitude (WGS84)', km: 'រយៈទទឹង និងរយៈបណ្តោយ (WGS84)' },
    category: 'geography',
    definition: {
      en: 'Angular geographic coordinate system locating every point on Earth. Mainland Cambodia spans roughly 10.4°N–14.7°N latitude and 102.3°E–107.6°E longitude.',
      km: 'ប្រព័ន្ធកូអរដោនេភូមិសាស្ត្រសកល។ កម្ពុជាស្ថិតនៅចន្លោះ ១០.៤°–១៤.៧° ជើង និង ១០២.៣°–១០៧.៦° កើត។',
    },
  },
  {
    id: 'prasat',
    term: { en: 'Prasat (ប្រាសាទ)', km: 'ប្រាសាទ (Prasat)' },
    category: 'architecture',
    definition: {
      en: 'From Sanskrit "prasada," referring in Khmer architecture to a sanctuary tower or monumental brick/stone temple representing the cosmic abode of deities (Mount Meru).',
      km: 'មកពីពាក្យសំស្ក្រឹត «ប្រាសាទ» សំដៅលើប្រាង្គ ឬទីសក្ការៈសាងពីឥដ្ឋ ឬថ្មភក់តំណាងឱ្យភ្នំព្រះសុមេរុ។',
    },
  },
  {
    id: 'baray',
    term: { en: 'Baray (បារាយណ៍)', km: 'បារាយណ៍ (Baray)' },
    category: 'architecture',
    definition: {
      en: 'Monumental rectangular artificial water reservoir constructed with raised earthen embankments (such as the 8 km West Baray), central to Angkorian irrigation and cosmic symbolism.',
      km: 'អាងស្តុកទឹករាងចតុកោណដ៏ធំសាងសង់ដោយលើកទំនប់ដីព័ទ្ធជុំវិញ (ដូចជាបារាយណ៍ខាងលិចប្រវែង ៨ គ.ម)។',
    },
  },
  {
    id: 'gopura',
    term: { en: 'Gopura (គោបុរៈ)', km: 'គោបុរៈ (ខ្លោងទ្វារប្រាសាទ)' },
    category: 'architecture',
    definition: {
      en: 'Monumental entrance pavilion piercing the concentric enclosure wall of a Khmer temple—often cruciform in plan and crowned by towers (including Bayon’s four-faced gateways).',
      km: 'ខ្លោងទ្វារចូលដ៏ធំនៅតាមកំពែងប្រាសាទខ្មែរ ដែលជាញឹកញាប់មានរាងកាកបាទ និងប្រាង្គនៅខាងលើ។',
    },
  },
  {
    id: 'bas-relief',
    term: { en: 'Bas-Relief (ចម្លាក់លៀនស្រាល)', km: 'ចម្លាក់លៀន (Bas-Relief)' },
    category: 'architecture',
    definition: {
      en: 'Low-relief narrative sculpture carved directly into stone walls and galleries, reaching supreme scale in Angkor Wat’s 600-meter mythological galleries and Bayon’s daily-life scenes.',
      km: 'ចម្លាក់រូបភាពលៀនចេញពីផ្ទៃជញ្ជាំងថ្មភក់ ដូចជាចម្លាក់ថែវប្រាសាទអង្គរវត្ត និងប្រាសាទបាយ័ន។',
    },
  },
  {
    id: 'laterite',
    term: { en: 'Laterite (ថ្មបាយក្រៀម)', km: 'ថ្មបាយក្រៀម (Laterite)' },
    category: 'architecture',
    definition: {
      en: 'Iron-rich porous reddish-brown soil cut soft from the earth that hardens permanently upon exposure to air—widely used for Khmer temple foundations, causeways, and outer enclosure walls.',
      km: 'ថ្មធម្មជាតិសម្បូរជាតិដែកពណ៌ក្រហមត្នោតដែលរឹងពេលត្រូវខ្យល់ ប្រើសម្រាប់គ្រឹះ ស្ពាន និងកំពែងប្រាសាទ។',
    },
  },
  {
    id: 'sandstone',
    term: { en: 'Sandstone (ថ្មភក់)', km: 'ថ្មភក់ (Sandstone)' },
    category: 'architecture',
    definition: {
      en: 'Fine sedimentary stone quarried primarily from Phnom Kulen and Dangrek escarpments, prized for dry-jointed monumental masonry and intricate relief carving (grey-green at Angkor Wat, rose-pink at Banteay Srei).',
      km: 'ថ្មភក់យកពីភ្នំគូលែន និងជួរភ្នំដងរែក ប្រើសម្រាប់កសាងប្រាង្គប្រាសាទ និងឆ្លាក់ក្បាច់ល្អិតល្អន់។',
    },
  },
  {
    id: 'anastylosis',
    term: { en: 'Anastylosis', km: 'វិធីសាស្ត្រជួសជុលអាណាស្ទីឡូស' },
    category: 'architecture',
    definition: {
      en: 'Archaeological restoration method dismantling unstable ruins stone by stone, stabilizing foundations, and reassembling original blocks in exact historical positions—pioneered in Cambodia at Banteay Srei (1931–1936).',
      km: 'បច្ចេកទេសជួសជុលប្រាសាទដោយរើថ្មដើមមកពង្រឹងគ្រឹះ រួចរៀបផ្គុំថ្មដើមឡើងវិញតាមទីតាំងពិត (ដំបូងនៅបន្ទាយស្រី ១៩៣១–១៩៣៦)។',
    },
  },
  {
    id: 'khmer-styles',
    term: { en: 'Khmer Architectural Styles', km: 'រចនាបថស្ថាបត្យកម្មខ្មែរ' },
    category: 'history',
    definition: {
      en: 'Chronological art-historical sequence named after flagship monuments: Phnom Da (6th c.), Sambor Prei Kuk (7th c.), Preah Ko (late 9th c.), Bakheng, Koh Ker, Banteay Srei, Khleang, Baphuon, Angkor Wat (12th c.), and Bayon (late 12th–13th c.).',
      km: 'លំដាប់រចនាបថសិល្បៈខ្មែរដូចជា៖ ភ្នំដា សំបូរព្រៃគុក ព្រះគោ បាខែង កោះកេរ បន្ទាយស្រី ឃ្លាំង បាពួន អង្គរវត្ត និងបាយ័ន។',
    },
  },
];

const seenGlossaryIds = new Set(BASE_GLOSSARY_TERMS.map((g) => g.id));
export const GLOSSARY_TERMS: GlossaryTerm[] = [
  ...BASE_GLOSSARY_TERMS,
  ...EXPANSION_GLOSSARY_TERMS.filter((g) => !seenGlossaryIds.has(g.id)),
];

const BASE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-highest-peak',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Which mountain is the highest peak in the Kingdom of Cambodia (1,813 m)?',
      km: 'តើភ្នំណាមួយជាកំពូលភ្នំខ្ពស់ជាងគេបំផុតនៅព្រះរាជាណាចក្រកម្ពុជា (១,៨១៣ ម៉ែត្រ)?',
    },
    options: [
      { id: 'phnom-aural', label: { en: 'Phnom Aural (Kampong Speu)', km: 'ភ្នំឱរ៉ាល់ (កំពង់ស្ពឺ)' } },
      { id: 'bokor', label: { en: 'Bokor Mountain (Kampot)', km: 'ភ្នំបូកគោ (កំពត)' } },
      { id: 'phnom-kulen', label: { en: 'Phnom Kulen (Siem Reap)', km: 'ភ្នំគូលែន (សៀមរាប)' } },
      { id: 'phnom-samkos', label: { en: 'Phnom Samkos (Pursat)', km: 'ភ្នំសំកុស (ពោធិ៍សាត់)' } },
    ],
    correctId: 'phnom-aural',
    explanation: {
      en: 'Phnom Aural rises to 1,813 meters in Kampong Speu’s eastern Cardamom range, followed by Phnom Samkos at 1,717 meters in Pursat.',
      km: 'ភ្នំឱរ៉ាល់មានកម្ពស់ ១,៨១៣ ម៉ែត្រនៅខេត្តកំពង់ស្ពឺ បន្ទាប់មកគឺភ្នំសំកុសកម្ពស់ ១,៧១៧ ម៉ែត្រនៅខេត្តពោធិ៍សាត់។',
    },
    sourceId: 'moe-cambodia',
  },
  {
    id: 'q-map-siem-reap',
    mode: 'map-province',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Click on the map to identify the province containing Angkor Wat and Phnom Kulen.',
      km: 'សូមចុចលើផែនទីដើម្បីជ្រើសរើសខេត្តដែលមានប្រាសាទអង្គរវត្ត និងភ្នំគូលែន។',
    },
    correctId: 'siem-reap',
    explanation: {
      en: 'Siem Reap lies on the northern shore of Tonle Sap Lake and safeguards the Angkor Archaeological Park.',
      km: 'ខេត្តសៀមរាបស្ថិតនៅភាគខាងជើងបឹងទន្លេសាប និងជាទីតាំងនៃឧទ្យានបុរាណវិទ្យាអង្គរ។',
    },
    sourceId: 'unesco-angkor',
  },
  {
    id: 'q-map-mondulkiri',
    mode: 'map-province',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Click on Cambodia’s largest province by land area (14,288 km²), home to Bou Sra Waterfall.',
      km: 'សូមចុចលើខេត្តដែលមានផ្ទៃដីធំជាងគេបំផុតនៅកម្ពុជា (១៤,២៨៨ គ.ម²) និងមានទឹកជ្រោះប៊ូស្រា។',
    },
    correctId: 'mondulkiri',
    explanation: {
      en: 'Mondulkiri in eastern Cambodia covers 14,288 km² yet has the lowest population density (6.6 persons/km² in 2024).',
      km: 'ខេត្តមណ្ឌលគិរីមានផ្ទៃដីធំជាងគេ (១៤,២៨៨ គ.ម²) និងមានដង់ស៊ីតេប្រជាជនទាបជាងគេ (៦,៦ នាក់/គ.ម²)។',
    },
    sourceId: 'nis-cips-2024',
  },
  {
    id: 'q-map-takeo',
    mode: 'map-province',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'Click on the southern province revered as the "Cradle of Cambodian Civilization," home to Phnom Da and Phnom Chisor.',
      km: 'សូមចុចលើខេត្តភាគខាងត្បូងដែលត្រូវបានប្រសិទ្ធនាមថា «ទឹកដីកំណើតអរិយធម៌ខ្មែរ» មានប្រាសាទភ្នំដា និងភ្នំជីសូរ។',
    },
    correctId: 'takeo',
    explanation: {
      en: 'Takeo preserves Angkor Borei and 6th-century Funan-era Phnom Da alongside 11th-century Phnom Chisor.',
      km: 'ខេត្តតាកែវរក្សាទុកអង្គរបុរី ប្រាសាទភ្នំដាសម័យហ្វូណន និងប្រាសាទភ្នំជីសូរសតវត្សទី១១។',
    },
    sourceId: 'unesco-tentative-kh',
  },
  {
    id: 'q-photo-banteay-srei',
    mode: 'photo-id',
    difficulty: 'standard',
    category: 'temples',
    photoLandmarkId: 'banteay-srei',
    prompt: {
      en: 'Which 10th-century rose-pink sandstone temple is shown in this photograph?',
      km: 'តើប្រាសាទថ្មភក់ពណ៌ផ្កាឈូកសតវត្សទី១០ ក្នុងរូបភាពនេះមានឈ្មោះអ្វី?',
    },
    options: [
      { id: 'banteay-srei', label: { en: 'Banteay Srei', km: 'ប្រាសាទបន្ទាយស្រី' } },
      { id: 'ta-keo', label: { en: 'Ta Keo', km: 'ប្រាសាទតាកែវ' } },
      { id: 'bakong', label: { en: 'Bakong', km: 'ប្រាសាទបាគង' } },
      { id: 'pre-rup', label: { en: 'Pre Rup', km: 'ប្រាសាទប្រែរូប' } },
    ],
    correctId: 'banteay-srei',
    explanation: {
      en: 'Banteay Srei (consecrated 967 CE) was carved in fine pink sandstone by royal counselor Yajnavaraha and restored via anastylosis in 1931–1936.',
      km: 'ប្រាសាទបន្ទាយស្រីសម្ពោធឆ្នាំ ៩៦៧ ឆ្លាក់ពីថ្មភក់ផ្កាឈូកដ៏ល្អិតល្អន់។',
    },
    sourceId: 'unesco-angkor',
  },
  {
    id: 'q-photo-koh-ker',
    mode: 'photo-id',
    difficulty: 'standard',
    category: 'temples',
    photoLandmarkId: 'koh-ker',
    prompt: {
      en: 'Identify this UNESCO World Heritage archaeological site inscribed in 2023.',
      km: 'តើរមណីយដ្ឋានបេតិកភណ្ឌពិភពលោក UNESCO ចុះបញ្ជីឆ្នាំ ២០២៣ ក្នុងរូបភាពនេះគឺជាកន្លែងណា?',
    },
    options: [
      { id: 'koh-ker', label: { en: 'Koh Ker (Prasat Thom)', km: 'ប្រាសាទកោះកេរ' } },
      { id: 'sambor-prei-kuk', label: { en: 'Sambor Prei Kuk', km: 'ប្រាសាទសំបូរព្រៃគុក' } },
      { id: 'beng-mealea', label: { en: 'Beng Mealea', km: 'ប្រាសាទបឹងមាលា' } },
      { id: 'baphuon', label: { en: 'Baphuon', km: 'ប្រាសាទបាពួន' } },
    ],
    correctId: 'koh-ker',
    explanation: {
      en: 'Koh Ker (ancient Lingapura) served as Jayavarman IV’s capital from 928 to 944 CE and was inscribed as Cambodia’s fourth UNESCO World Heritage Site in 2023.',
      km: 'កោះកេរជាអតីតរាជធានីរបស់ព្រះបាទជ័យវរ្ម័នទី៤ (៩២៨–៩៤៤) និងចុះបញ្ជី UNESCO ឆ្នាំ ២០២៣។',
    },
    sourceId: 'unesco-koh-ker',
  },
  {
    id: 'q-photo-yeak-laom',
    mode: 'photo-id',
    difficulty: 'standard',
    category: 'nature',
    photoLandmarkId: 'yeak-laom-lake',
    prompt: {
      en: 'Identify this 4,000-year-old volcanic crater lake in northeastern Cambodia.',
      km: 'តើបឹងមាត់ភ្នំភ្លើងអាយុកាល ៤,០០០ ឆ្នាំនៅភាគឦសានកម្ពុជាក្នុងរូបភាពនេះមានឈ្មោះអ្វី?',
    },
    options: [
      { id: 'yeak-laom-lake', label: { en: 'Yeak Laom Lake (Ratanakiri)', km: 'បឹងយក្សឡោម (រតនគិរី)' } },
      { id: 'tonle-sap', label: { en: 'Tonle Sap Lake', km: 'បឹងទន្លេសាប' } },
      { id: 'srah-srang', label: { en: 'Srah Srang', km: 'ស្រះស្រង់' } },
      { id: 'kamping-puoy', label: { en: 'Kamping Puoy', km: 'អាងកំពីងពួយ' } },
    ],
    correctId: 'yeak-laom-lake',
    explanation: {
      en: 'Yeak Laom in Ratanakiri is an 800 m wide, 48 m deep volcanic crater lake stewarded by the indigenous Tampuan community.',
      km: 'បឹងយក្សឡោមស្ថិតនៅខេត្តរតនគិរី មានជម្រៅ ៤៨ ម៉ែត្រ និងគ្រប់គ្រងដោយសហគមន៍ជនជាតិដើមទំពួន។',
    },
    sourceId: 'moe-cambodia',
  },
  {
    id: 'q-period-sambor',
    mode: 'period-match',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'To which historical era do the 7th-century octagonal brick towers of Sambor Prei Kuk belong?',
      km: 'តើប្រាសាទឥដ្ឋរាងប្រាំបីជ្រុងសំបូរព្រៃគុកសតវត្សទី៧ ស្ថិតក្នុងសម័យប្រវត្តិសាស្ត្រណា?',
    },
    options: [
      { id: 'prehistoric-funan', label: { en: 'Prehistoric & Funan Era (1st–6th c.)', km: 'សម័យហ្វូណន (សតវត្សទី១–៦)' } },
      { id: 'chenla', label: { en: 'Chenla Period (6th–8th c.)', km: 'សម័យចេនឡា (សតវត្សទី៦–៨)' } },
      { id: 'classical-angkor', label: { en: 'Classical Angkor Era (10th–12th c.)', km: 'សម័យមហានគរ (សតវត្សទី១០–១២)' } },
      { id: 'bayon-late-angkor', label: { en: 'Bayon Era (Late 12th–13th c.)', km: 'សម័យបាយ័ន (ចុងសតវត្សទី១២–១៣)' } },
    ],
    correctId: 'chenla',
    explanation: {
      en: 'Sambor Prei Kuk (ancient Ishanapura) was the capital of the Chenla Kingdom under King Ishanavarman I in the early 7th century.',
      km: 'សំបូរព្រៃគុក (ឦសានបុរៈ) ជារាជធានីនៃអាណាចក្រចេនឡាក្រោមរាជ្យព្រះបាទឦសានវរ្ម័នទី១។',
    },
    sourceId: 'unesco-sambor',
  },
  {
    id: 'q-period-bayon',
    mode: 'period-match',
    difficulty: 'standard',
    category: 'temples',
    prompt: {
      en: 'Which Khmer monarch commissioned Bayon, Ta Prohm, Preah Khan, and Banteay Chhmar?',
      km: 'តើព្រះមហាក្សត្រខ្មែរអង្គណាដែលបានកសាងប្រាសាទបាយ័ន តាព្រហ្ម ព្រះខ័ន និងបន្ទាយឆ្មារ?',
    },
    options: [
      { id: 'jayavarman-vii', label: { en: 'Jayavarman VII (r. 1181–c. 1218)', km: 'ព្រះបាទជ័យវរ្ម័នទី៧' } },
      { id: 'suryavarman-ii', label: { en: 'Suryavarman II (r. 1113–c. 1150)', km: 'ព្រះបាទសូរ្យវរ្ម័នទី២' } },
      { id: 'indravarman-i', label: { en: 'Indravarman I (r. 877–889)', km: 'ព្រះបាទឥន្ទ្រវរ្ម័នទី១' } },
      { id: 'jayavarman-iv', label: { en: 'Jayavarman IV (r. 928–941)', km: 'ព្រះបាទជ័យវរ្ម័នទី៤' } },
    ],
    correctId: 'jayavarman-vii',
    explanation: {
      en: 'Jayavarman VII led the largest Mahayana Buddhist architectural program in Cambodian history across Angkor and provincial centers.',
      km: 'ព្រះបាទជ័យវរ្ម័នទី៧ បានដឹកនាំកម្មវិធីសាងសង់ប្រាសាទពុទ្ធសាសនាមហាយានធំជាងគេក្នុងប្រវត្តិសាស្ត្រខ្មែរ។',
    },
    sourceId: 'unesco-angkor',
  },
  {
    id: 'q-newest-province',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'geography',
    prompt: {
      en: 'Which province was established in December 2013 as Cambodia’s 25th provincial-level division?',
      km: 'តើខេត្តណាដែលត្រូវបានបង្កើតឡើងនៅខែធ្នូ ឆ្នាំ ២០១៣ ជាខេត្តទី ២៥ របស់កម្ពុជា?',
    },
    options: [
      { id: 'tboung-khmum', label: { en: 'Tboung Khmum', km: 'ខេត្តត្បូងឃ្មុំ' } },
      { id: 'kep', label: { en: 'Kep', km: 'ខេត្តកែប' } },
      { id: 'pailin', label: { en: 'Pailin', km: 'ខេត្តប៉ៃលិន' } },
      { id: 'oddar-meanchey', label: { en: 'Oddar Meanchey', km: 'ខេត្តឧត្តរមានជ័យ' } },
    ],
    correctId: 'tboung-khmum',
    explanation: {
      en: 'Tboung Khmum was formed in December 2013 from the eastern districts of Kampong Cham, with Suong as its capital.',
      km: 'ខេត្តត្បូងឃ្មុំត្រូវបានបំបែកចេញពីខេត្តកំពង់ចាមនៅខែធ្នូ ឆ្នាំ ២០១៣ ដោយមានក្រុងសួងជាទីរួមខេត្ត។',
    },
    sourceId: 'nis-cips-2024',
  },
  {
    id: 'q-dolphins-province',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'nature',
    prompt: {
      en: 'In which province is Kampi—the primary Mekong River habitat for critically endangered Irrawaddy dolphins—located?',
      km: 'តើអន្លង់ផ្សោតកាំពីដែលជាជម្រកសត្វផ្សោតទន្លេមេគង្គស្ថិតនៅក្នុងខេត្តណា?',
    },
    options: [
      { id: 'kratie', label: { en: 'Kratie', km: 'ខេត្តក្រចេះ' } },
      { id: 'kampong-chhnang', label: { en: 'Kampong Chhnang', km: 'ខេត្តកំពង់ឆ្នាំង' } },
      { id: 'prey-veng', label: { en: 'Prey Veng', km: 'ខេត្តព្រៃវែង' } },
      { id: 'battambang', label: { en: 'Battambang', km: 'ខេត្តបាត់ដំបង' } },
    ],
    correctId: 'kratie',
    explanation: {
      en: 'Kampi lies 15 km north of Kratie town along a deep rocky stretch of the Mekong protected by community river guards.',
      km: 'អន្លង់កាំពីស្ថិតនៅចម្ងាយ ១៥ គ.ម ភាគខាងជើងក្រុងក្រចេះតាមដងទន្លេមេគង្គ។',
    },
    sourceId: 'moe-cambodia',
  },
  {
    id: 'q-ta-keo-sandstone',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'temples',
    prompt: {
      en: 'Which Angkorian temple was the first state temple built entirely of sandstone yet famously left uncarved?',
      km: 'តើប្រាសាទណានៅតំបន់អង្គរដែលជាប្រាសាទរដ្ឋដំបូងសាងទាំងស្រុងពីថ្មភក់ ប៉ុន្តែមិនទាន់បានឆ្លាក់ក្បាច់រួចរាល់?',
    },
    options: [
      { id: 'ta-keo', label: { en: 'Ta Keo', km: 'ប្រាសាទតាកែវ' } },
      { id: 'east-mebon', label: { en: 'East Mebon', km: 'ប្រាសាទមេបុណ្យខាងកើត' } },
      { id: 'banteay-kdei', label: { en: 'Banteay Kdei', km: 'ប្រាសាទបន្ទាយក្តី' } },
      { id: 'prasat-kravan', label: { en: 'Prasat Kravan', km: 'ប្រាសាទក្រវ៉ាន់' } },
    ],
    correctId: 'ta-keo',
    explanation: {
      en: 'Begun under Jayavarman V around 975–1000 CE, Ta Keo reveals how Khmer builders completed entire dry-jointed sandstone structures before carving reliefs in situ.',
      km: 'ប្រាសាទតាកែវបង្ហាញឱ្យឃើញពីបច្ចេកទេសសាងសង់ថ្មភក់ខ្មែរដែលតម្រៀបថ្មជាមុនសិនមុននឹងឆ្លាក់ក្បាច់។',
    },
    sourceId: 'apsara-authority',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...BASE_QUIZ_QUESTIONS,
  ...EXPANSION_QUIZ_QUESTIONS,
];
