import type { LocalizedText } from '@/schemas/atlas.schema';

export interface VirtualJourneyChapter {
  id: string;
  title: LocalizedText;
  narration: LocalizedText;
  camera: {
    center: [number, number];
    zoom: number;
    pitch: number;
    bearing: number;
  };
  enable3D?: boolean;
  landmarkId?: string;
  provinceId?: string;
  audioArticleId?: string;
}

export interface VirtualJourney {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  theme: LocalizedText;
  estimatedMinutes: number;
  coverLandmarkId?: string;
  coverProvinceId?: string;
  chapters: VirtualJourneyChapter[];
}

export const VIRTUAL_JOURNEYS: VirtualJourney[] = [
  {
    id: 'journey-discover-cambodia',
    title: { en: 'Discover Cambodia — Four Regions', km: 'ស្វែងយល់ពីកម្ពុជា — ភូមិភាគទាំងបួន' },
    subtitle: {
      en: 'An introductory narrated voyage from Phnom Penh’s river confluence to Angkor, the Cardamom peaks, and the Gulf coast.',
      km: 'ដំណើរនិទានណែនាំពីចតុមុខភ្នំពេញ ទៅតំបន់អង្គរ ជួរភ្នំក្រវាញ និងឆ្នេរសមុទ្រកម្ពុជា។',
    },
    theme: { en: 'National Overview', km: 'ទិដ្ឋភាពទូទាំងប្រទេស' },
    estimatedMinutes: 6,
    coverLandmarkId: 'angkor-wat',
    chapters: [
      {
        id: 'ch-chaktomuk',
        title: { en: 'Phnom Penh & The Four Faces River', km: 'រាជធានីភ្នំពេញ និងទន្លេចតុមុខ' },
        narration: {
          en: 'Our journey begins at Chaktomuk, where the Mekong, Tonle Sap, and Bassac rivers converge beside the Royal Palace of Phnom Penh—Cambodia’s historic capital since the 15th century.',
          km: 'ដំណើររបស់យើងចាប់ផ្ដើមពីទន្លេចតុមុខ ជាចំណុចប្រសព្វនៃទន្លេមេគង្គ ទន្លេសាប និងទន្លេបាសាក់ ក្បែរព្រះបរមរាជវាំងភ្នំពេញ។',
        },
        camera: { center: [104.931, 11.564], zoom: 11.4, pitch: 45, bearing: -15 },
        landmarkId: 'royal-palace',
        provinceId: 'phnom-penh',
        audioArticleId: 'province:phnom-penh',
      },
      {
        id: 'ch-tonle-sap',
        title: { en: 'The Pulsing Heart of Tonle Sap', km: 'បឹងទន្លេសាប — បេះដូងនៃកម្ពុជា' },
        narration: {
          en: 'Flying northwest across the central floodplain, Tonle Sap Lake expands up to fivefold during the southwest monsoon, sustaining one of the world’s most productive inland freshwater fisheries.',
          km: 'បឹងទន្លេសាបរីកធំឡើងដល់ ៥ ដងក្នុងរដូវវស្សា ផ្ដល់ធនធានជលផលទឹកសាបដ៏សម្បូរបែបបំផុតមួយលើពិភពលោក។',
        },
        camera: { center: [104.08, 12.88], zoom: 8.6, pitch: 35, bearing: 10 },
        landmarkId: 'tonle-sap',
        audioArticleId: 'physical:phys-tonle-sap-lake',
      },
      {
        id: 'ch-angkor-wat',
        title: { en: 'Angkor Wat & The Khmer Empire', km: 'ប្រាសាទអង្គរវត្ត និងអាណាចក្រខ្មែរ' },
        narration: {
          en: 'North of the great lake rises Angkor Wat, built in the 12th century under King Suryavarman II—the world’s largest religious monument and enduring symbol of Cambodian civilization.',
          km: 'ភាគខាងជើងបឹងទន្លេសាបគឺប្រាសាទអង្គរវត្ត កសាងក្នុងសតវត្សទី១២ ក្រោមរាជ្យព្រះបាទសូរ្យវរ្ម័នទី២ ជានិមិត្តរូបដ៏ឧត្តុង្គឧត្តមនៃអរិយធម៌ខ្មែរ។',
        },
        camera: { center: [103.867, 13.4125], zoom: 13.4, pitch: 54, bearing: 20 },
        enable3D: true,
        landmarkId: 'angkor-wat',
        provinceId: 'siem-reap',
        audioArticleId: 'landmark:angkor-wat',
      },
      {
        id: 'ch-cardamoms',
        title: { en: 'Phnom Aural & The Cardamom Highlands', km: 'ភ្នំឱរ៉ាល់ និងជួរភ្នំក្រវាញ' },
        narration: {
          en: 'Turning southwest into 3D relief, Phnom Aural rises to 1,813 meters—Cambodia’s highest peak—anchoring Southeast Asia’s largest remaining mainland rainforest wilderness.',
          km: 'ភ្នំឱរ៉ាល់មានកម្ពស់ ១,៨១៣ ម៉ែត្រ ជាកំពូលភ្នំខ្ពស់ជាងគេនៅកម្ពុជា និងជាផ្នែកនៃព្រៃស្រោងធំជាងគេក្នុងតំបន់អាស៊ីអាគ្នេយ៍ដីគោក។',
        },
        camera: { center: [104.172, 12.032], zoom: 9.8, pitch: 62, bearing: -35 },
        enable3D: true,
        landmarkId: 'phnom-aural',
        provinceId: 'kampong-speu',
        audioArticleId: 'physical:phys-phnom-aural',
      },
      {
        id: 'ch-coast',
        title: { en: 'Gulf Coast, Kampot & Koh Rong', km: 'ឆ្នេរសមុទ្រ កំពត និងកោះរ៉ុង' },
        narration: {
          en: 'Our journey concludes along Cambodia’s 443-kilometer Gulf of Thailand coastline—from Kampot’s pepper foothills to the coral reefs and marine national park of Koh Rong.',
          km: 'ដំណើរបញ្ចប់នៅតាមបណ្ដោយឆ្នេរសមុទ្រប្រវែង ៤៤៣ គីឡូម៉ែត្រ ពីចម្ការម្រេចកំពតដល់ឧទ្យានជាតិសមុទ្រកោះរ៉ុង។',
        },
        camera: { center: [103.28, 10.71], zoom: 10.2, pitch: 44, bearing: 15 },
        landmarkId: 'koh-rong',
        provinceId: 'preah-sihanouk',
        audioArticleId: 'landmark:koh-rong',
      },
    ],
  },
  {
    id: 'journey-heart-of-angkor',
    title: { en: 'The Heart of Angkor', km: 'បេះដូងនៃតំបន់អង្គរ' },
    subtitle: {
      en: 'Trace four centuries of sacred stone architecture across Siem Reap’s monumental hydraulic capital.',
      km: 'តាមដានស្ថាបត្យកម្មថ្មបុរាណបួនសតវត្សនៃរាជធានីអង្គរក្នុងខេត្តសៀមរាប។',
    },
    theme: { en: 'Temples & Architecture', km: 'ប្រាសាទ និងស្ថាបត្យកម្ម' },
    estimatedMinutes: 5,
    coverLandmarkId: 'bayon',
    chapters: [
      {
        id: 'ang-kulen',
        title: { en: 'Phnom Kulen — Birthplace of the Empire (802 CE)', km: 'ភ្នំគូលែន — ទីកំណើតអាណាចក្រអង្គរ (គ.ស. ៨០២)' },
        narration: {
          en: 'On the sandstone plateau of Mahendraparvata (Phnom Kulen), Jayavarman II declared Khmer independence in 802 CE, and royal quarries supplied the stone for Angkor’s monuments.',
          km: 'លើខ្ពង់រាបភ្នំគូលែន (មហេន្ទ្របវ៌ត) ព្រះបាទជ័យវរ្ម័នទី២ បានប្រកាសឯករាជ្យក្នុងឆ្នាំ ៨០២ និងជាកន្លែងយកថ្មភក់កសាងប្រាសាទអង្គរ។',
        },
        camera: { center: [104.113, 13.568], zoom: 10.8, pitch: 56, bearing: 10 },
        enable3D: true,
        landmarkId: 'phnom-kulen',
        audioArticleId: 'landmark:phnom-kulen',
      },
      {
        id: 'ang-banteay-srei',
        title: { en: 'Banteay Srei — Citadel of Pink Sandstone', km: 'ប្រាសាទបន្ទាយស្រី — ត្បូងថ្មភក់ពណ៌ផ្កាឈូក' },
        narration: {
          en: 'Consecrated in 967 CE by royal counselor Yajnavaraha, Banteay Srei features Cambodia’s most intricate miniature sandstone pediments and narrative lintels.',
          km: 'កសាងឆ្នាំ ៩៦៧ ដោយព្រាហ្មណ៍យជ្ញវរាហៈ ប្រាសាទបន្ទាយស្រីល្បីដោយចម្លាក់ល្អិតឆ្មារលើថ្មភក់ពណ៌ផ្កាឈូក។',
        },
        camera: { center: [103.963, 13.599], zoom: 13.2, pitch: 48, bearing: 0 },
        landmarkId: 'banteay-srei',
        audioArticleId: 'landmark:banteay-srei',
      },
      {
        id: 'ang-wat',
        title: { en: 'Angkor Wat — Mount Meru in Stone', km: 'ប្រាសាទអង្គរវត្ត — ភ្នំព្រះសុមេរុក្នុងថ្ម' },
        narration: {
          en: 'Facing west across a 190-meter moat, Angkor Wat unites cosmic Hindu-Buddhist geometry with 600 meters of continuous carved narrative bas-reliefs.',
          km: 'បែរមុខទៅទិសខាងលិចឆ្លងកសិណទឹក ១៩០ ម៉ែត្រ ប្រាសាទអង្គរវត្តផ្សារភ្ជាប់ស្ថាបត្យកម្មចក្រវាឡ និងថែវចម្លាក់លៀន ៦០០ ម៉ែត្រ។',
        },
        camera: { center: [103.867, 13.4125], zoom: 14.0, pitch: 55, bearing: 25 },
        enable3D: true,
        landmarkId: 'angkor-wat',
        audioArticleId: 'landmark:angkor-wat',
      },
      {
        id: 'ang-bayon',
        title: { en: 'Bayon & Angkor Thom — City of Compassionate Faces', km: 'ប្រាសាទបាយ័ន និងអង្គរធំ' },
        narration: {
          en: 'At the center of Jayavarman VII’s walled capital of Angkor Thom, Bayon’s face towers gaze serenely over the four directions while outer reliefs chronicle daily Khmer life.',
          km: 'កណ្ដាលរាជធានីអង្គរធំនៃព្រះបាទជ័យវរ្ម័នទី៧ ប្រាង្គមុខព្រហ្មបាយ័នញញឹមសម្លឹងទិសទាំងបួន។',
        },
        camera: { center: [103.8589, 13.4413], zoom: 14.0, pitch: 54, bearing: -15 },
        enable3D: true,
        landmarkId: 'bayon',
        audioArticleId: 'landmark:bayon',
      },
      {
        id: 'ang-ta-prohm',
        title: { en: 'Ta Prohm — Sanctuary Embraced by Forest', km: 'ប្រាសាទតាព្រហ្ម — ប្រាសាទ និងឫសឈើធម្មជាតិ' },
        narration: {
          en: 'Founded in 1186 as the royal monastery of Rajavihara, Ta Prohm illustrates the dramatic interplay between 12th-century stonework and towering silk-cotton trees.',
          km: 'កសាងឆ្នាំ ១១៨៦ ជារាជវិហារឧទ្ទិសដល់ព្រះមាតា តាព្រហ្មល្បីដោយដើមស្ពុងធំៗឱបព័ទ្ធថ្មប្រាសាទ។',
        },
        camera: { center: [103.889, 13.4348], zoom: 14.0, pitch: 52, bearing: 10 },
        landmarkId: 'ta-prohm',
        audioArticleId: 'landmark:ta-prohm',
      },
    ],
  },
  {
    id: 'journey-ancient-capitals',
    title: { en: 'Ancient Cambodian Capitals Across 1,500 Years', km: 'រាជធានីបុរាណកម្ពុជាក្នុងរយៈពេល ១,៥០០ ឆ្នាំ' },
    subtitle: {
      en: 'Follow the shifting political centers of Khmer civilization from Funan and Chenla to Angkor, Oudong, and Phnom Penh.',
      km: 'តាមដានការផ្លាស់ប្ដូររាជធានីខ្មែរពីសម័យហ្វូណន ចេនឡា អង្គរ ឧត្ដុង្គ រហូតដល់ភ្នំពេញ។',
    },
    theme: { en: 'Historical Atlas', km: 'ផែនទីប្រវត្តិសាស្ត្រ' },
    estimatedMinutes: 6,
    coverLandmarkId: 'sambor-prei-kuk',
    chapters: [
      {
        id: 'cap-angkor-borei',
        title: { en: 'Angkor Borei — Funan Delta Heartland', km: 'អង្គរបុរី — មជ្ឈមណ្ឌលសម័យហ្វូណន' },
        narration: {
          en: 'Connected by ancient canals to the maritime port of Oc Eo, Angkor Borei in Takeo preserves the oldest dated Old Khmer inscription (K.600, 611 CE) and pre-Angkorian brick shrines.',
          km: 'អង្គរបុរីក្នុងខេត្តតាកែវតភ្ជាប់តាមព្រែកជីកបុរាណទៅកំពង់ផែអូរកែវ និងរក្សាទុកសិលាចារឹកខ្មែរបុរាណចាស់ជាងគេឆ្នាំ ៦១១។',
        },
        camera: { center: [104.978, 10.992], zoom: 11.2, pitch: 40, bearing: 0 },
        landmarkId: 'phnom-da',
        provinceId: 'takeo',
        audioArticleId: 'capital:angkor-borei-capital',
      },
      {
        id: 'cap-ishanapura',
        title: { en: 'Ishanapura (Sambor Prei Kuk) — Chenla Capital', km: 'ឦសានបុរៈ (សំបូរព្រៃគុក) — រាជធានីចេនឡា' },
        narration: {
          en: 'Established by King Ishanavarman I in the early 7th century along the Sen River in Kampong Thom, Sambor Prei Kuk’s forested octagonal brick towers earned UNESCO inscription in 2017.',
          km: 'ស្ថាបនាដោយព្រះបាទឦសានវរ្ម័នទី១ ក្នុងសតវត្សទី៧ នៅខេត្តកំពង់ធំ និងចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO ឆ្នាំ ២០១៧។',
        },
        camera: { center: [105.044, 12.868], zoom: 12.0, pitch: 45, bearing: 15 },
        landmarkId: 'sambor-prei-kuk',
        provinceId: 'kampong-thom',
        audioArticleId: 'capital:ishanapura-sambor-prei-kuk',
      },
      {
        id: 'cap-koh-ker',
        title: { en: 'Chok Gargyar (Koh Ker) — Imperial Pyramid Capital', km: 'ឆោកគគ៌្យរ (កោះកេរ) — រាជធានីប្រាសាទពីរ៉ាមីត' },
        narration: {
          en: 'From 928 to 944 CE, King Jayavarman IV shifted the imperial capital northeast to Preah Vihear’s forests, erecting the bold seven-tiered sandstone pyramid of Prasat Thom.',
          km: 'ពីឆ្នាំ ៩២៨ ដល់ ៩៤៤ ព្រះបាទជ័យវរ្ម័នទី៤ បានលើករាជធានីទៅកោះកេរ និងសាងសង់ប្រាសាទប្រាង្គ ៧ ជាន់ដ៏អស្ចារ្យ។',
        },
        camera: { center: [104.5396, 13.7835], zoom: 12.6, pitch: 52, bearing: -20 },
        enable3D: true,
        landmarkId: 'koh-ker',
        provinceId: 'preah-vihear',
        audioArticleId: 'capital:koh-ker-capital',
      },
      {
        id: 'cap-oudong',
        title: { en: 'Oudong — Royal Ridge of Post-Angkor Cambodia', km: 'ឧត្ដុង្គ — ព្រះរាជធានីសម័យក្រោយអង្គរ' },
        narration: {
          en: 'Serving as Cambodia’s royal capital from 1618 to 1866, the hilltop stupas of Phnom Udong overlook the plains northwest of Phnom Penh and enshrine revered royal relics.',
          km: 'ជារាជធានីកម្ពុជាពីឆ្នាំ ១៦១៨ ដល់ ១៨៦៦ ភ្នំឧត្ដុង្គមានព្រះចេតិយតម្កល់ព្រះបរមអដ្ឋិធាតុព្រះមហាក្សត្រខ្មែរ។',
        },
        camera: { center: [104.749, 11.825], zoom: 12.5, pitch: 54, bearing: 10 },
        enable3D: true,
        landmarkId: 'oudong',
        provinceId: 'kandal',
        audioArticleId: 'capital:oudong-capital',
      },
    ],
  },
  {
    id: 'journey-mekong-river',
    title: { en: 'Following the Mekong Through Cambodia', km: 'តាមដងទន្លេមេគង្គឆ្លងកាត់កម្ពុជា' },
    subtitle: {
      en: 'Trace 486 km of river life from Ramsar flooded forests and Irrawaddy dolphin pools to the Chaktomuk confluence.',
      km: 'តាមដានជីវិតតាមដងទន្លេមេគង្គប្រវែង ៤៨៦ គីឡូម៉ែត្រ ពីតំបន់រ៉ាមសារ និងផ្សោតក្រចេះដល់ភ្នំពេញ។',
    },
    theme: { en: 'Water & Ecosystems', km: 'ទឹក និងប្រព័ន្ធអេកូឡូស៊ី' },
    estimatedMinutes: 4,
    coverLandmarkId: 'kampi-mekong-dolphins',
    chapters: [
      {
        id: 'mk-stung-treng',
        title: { en: 'Stung Treng Ramsar & 3S Confluence', km: 'តំបន់រ៉ាមសារស្ទឹងត្រែង និងចំណុចប្រសព្វទន្លេ ៣ស' },
        narration: {
          en: 'Entering Cambodia from Laos over rocky rapids, the Mekong merges with the Sekong, Sesan, and Srepok rivers—creating braided sandstone islands and flooded riverine forest.',
          km: 'ហូរចូលកម្ពុជាតាមខេត្តស្ទឹងត្រែង ទន្លេមេគង្គជួបជាមួយទន្លេសេកុង សេសាន និងស្រែពក បង្កើតជាតំបន់ព្រៃលិចទឹករ៉ាមសារ។',
        },
        camera: { center: [105.97, 13.53], zoom: 9.8, pitch: 40, bearing: 0 },
        landmarkId: 'mekong-stung-treng',
        provinceId: 'stung-treng',
        audioArticleId: 'physical:phys-mekong-river',
      },
      {
        id: 'mk-kampi',
        title: { en: 'Kampi Deep Pools — Irrawaddy Dolphin Sanctuary', km: 'អន្លង់កាំពី — ជម្រកសត្វផ្សោតទន្លេមេគង្គ' },
        narration: {
          en: 'North of Kratie town, deep alluvial channels shelter Cambodia’s remaining freshwater Irrawaddy dolphins alongside tranquil river islands like Koh Trong.',
          km: 'ភាគខាងជើងក្រុងក្រចេះ អន្លង់ទឹកជ្រៅកាំពីជាជម្រកសត្វផ្សោតទឹកសាបដ៏កម្ររបស់កម្ពុជា។',
        },
        camera: { center: [106.017, 12.607], zoom: 11.4, pitch: 44, bearing: 12 },
        landmarkId: 'kampi-mekong-dolphins',
        provinceId: 'kratie',
        audioArticleId: 'landmark:kampi-mekong-dolphins',
      },
      {
        id: 'mk-kampong-cham',
        title: { en: 'Kampong Cham & Koh Pen Bamboo Bridge', km: 'កំពង់ចាម និងស្ពានឫស្សីកោះប៉ែន' },
        narration: {
          en: 'Broadening across fertile alluvial plains, the Mekong passes Kizuna Bridge and Koh Pen island, where villagers rebuild a seasonal hand-woven bamboo bridge each dry season.',
          km: 'ទន្លេមេគង្គហូរកាត់ខេត្តកំពង់ចាម ស្ពានគីហ្ស៊ូណា និងកោះប៉ែនដ៏ល្បីល្បាញដោយស្ពានឫស្សីរដូវប្រាំង។',
        },
        camera: { center: [105.47, 11.98], zoom: 11.6, pitch: 42, bearing: -10 },
        landmarkId: 'koh-pen-bridge',
        provinceId: 'kampong-cham',
        audioArticleId: 'province:kampong-cham',
      },
    ],
  },
];
