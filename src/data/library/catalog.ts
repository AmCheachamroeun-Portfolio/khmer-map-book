import type { DigitalBook, DigitalBookCatalogEntry, LibraryCollectionId } from '@/schemas/library.schema';

export interface LibraryCollectionMeta {
  id: LibraryCollectionId;
  title: { en: string; km: string };
  description: { en: string; km: string };
}

export const LIBRARY_COLLECTIONS: LibraryCollectionMeta[] = [
  {
    id: 'cambodian-history',
    title: { en: 'Cambodian History (Books I–VII)', km: 'ប្រវត្តិសាស្ត្រកម្ពុជា (សៀវភៅទី១–៧)' },
    description: {
      en: 'Chronological historical volumes from 71,000 BP Laang Spean to contemporary Cambodia.',
      km: 'សៀវភៅប្រវត្តិសាស្ត្រតាមលំដាប់កាលបរិច្ឆេទ ចាប់ពីល្អាងស្ពានដល់កម្ពុជាបច្ចុប្បន្ន។',
    },
  },
  {
    id: 'khmer-empire',
    title: { en: 'The Khmer Empire', km: 'អាណាចក្រខ្មែរ (អង្គរ)' },
    description: {
      en: 'Imperial governance, rulers, capitals, and the multi-causal transformation of Angkor.',
      km: 'រដ្ឋបាលអាណាចក្រ ព្រះមហាក្សត្រ រាជធានី និងការផ្លាស់ប្តូរនៃសម័យអង្គរ។',
    },
  },
  {
    id: 'temples-architecture',
    title: { en: 'Temples & Architecture', km: 'ប្រាសាទ និងស្ថាបត្យកម្ម' },
    description: {
      en: 'Angkor Wat flagship monograph and individually researched studies of Cambodia’s great temples.',
      km: 'សៀវភៅសិក្សាលម្អិតអំពីអង្គរវត្ត និងមហាប្រាសាទបុរាណទូទាំងកម្ពុជា។',
    },
  },
  {
    id: 'ancient-engineering',
    title: { en: 'Ancient Khmer Engineering', km: 'វិស្វកម្មខ្មែរបុរាណ' },
    description: {
      en: 'Hydraulic barays, sandstone quarries, corbelled stone vaults, and Greater Angkor LiDAR.',
      km: 'បារាយណ៍ធារាសាស្ត្រ ការកាត់ថ្មភក់ ដំបូលកោងតម្រួត និងរបកគំហើញ LiDAR។',
    },
  },
  {
    id: 'everyday-life-society',
    title: { en: 'Everyday Life & Society', km: 'ជីវភាពប្រចាំថ្ងៃ និងសង្គមបុរាណ' },
    description: {
      en: 'Markets, timber homes, agriculture, and Zhou Daguan’s 1296–1297 eyewitness record.',
      km: 'ទីផ្សារ ផ្ទះឈើ កសិកម្ម និងកំណត់ត្រាសាក្សីផ្ទាល់ភ្នែករបស់ ជីវ តាក្វាន់។',
    },
  },
  {
    id: 'provincial-histories',
    title: { en: 'Provincial Histories', km: 'ប្រវត្តិ ២៥ រាជធានី-ខេត្ត' },
    description: {
      en: 'Regional and provincial histories covering all 24 provinces and Phnom Penh Capital.',
      km: 'ប្រវត្តិ និងអត្តសញ្ញាណភូមិសាស្ត្រនៃ ២៤ ខេត្ត និងរាជធានីភ្នំពេញ។',
    },
  },
  {
    id: 'geography-nature',
    title: { en: 'Geography, Wildlife & Communities', km: 'ភូមិសាស្ត្រ ធម្មជាតិ និងសហគមន៍' },
    description: {
      en: 'Mekong–Tonle Sap hydrology, mountain ecosystems, IUCN wildlife, and indigenous communities.',
      km: 'ប្រព័ន្ធមេគង្គ-ទន្លេសាប ភ្នំ សត្វព្រៃ IUCN និងជនជាតិដើមភាគតិច។',
    },
  },
  {
    id: 'culture-arts-literature',
    title: { en: 'Arts, Architecture, Cuisine & Literature', km: 'សិល្បៈ ស្ថាបត្យកម្ម ម្ហូប និងអក្សរសាស្ត្រ' },
    description: {
      en: 'UNESCO living traditions, traditional Khmer homes, textiles, cuisine, and classical poetry.',
      km: 'សិល្បៈ UNESCO ផ្ទះប្រពៃណីខ្មែរ ក្រមា-សូត្រ ម្ហូប និងអក្សរសាស្ត្រខ្មែរ។',
    },
  },
  {
    id: 'mythology-traditions',
    title: { en: 'Mythology & Legends', km: 'ទេវកថា និងរឿងព្រេង' },
    description: {
      en: 'Naga traditions, Preah Thong & Neang Neak, and geographic folklore clearly distinguished from history.',
      km: 'ប្រពៃណីនាគ ព្រះថោងនាងនាគ និងរឿងព្រេងភូមិសាស្ត្រ បែងចែកច្បាស់ពីប្រវត្តិសាស្ត្រ។',
    },
  },
  {
    id: 'epigraphy-language',
    title: { en: 'Khmer Language & Epigraphy', km: 'ភាសាខ្មែរ និងសិលាចារឹក' },
    description: {
      en: 'Fourteen centuries of Khmer script from 611 CE Old Khmer steles to Chuon Nath’s Dictionary.',
      km: 'ដប់បួនសតវត្សនៃអក្សរខ្មែរ ពីសិលាចារឹកឆ្នាំ ៦១១ ដល់វចនានុក្រមសម្តេច ជួន ណាត។',
    },
  },
];

export const DIGITAL_LIBRARY_CATALOG: DigitalBookCatalogEntry[] = [
  {
    id: 'book-angkor-wat',
    bookNumber: 'Flagship Monograph',
    collectionId: 'temples-architecture',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Angkor Wat: Cosmology, Engineering, Bas-Reliefs & Living Heritage',
      km: 'ប្រាសាទអង្គរវត្ត៖ លោកម្យូហ៍វិទ្យា វិស្វកម្ម ចម្លាក់លៀន និងបេតិកភណ្ឌរស់រវើក',
    },
    subtitle: {
      en: 'From Suryavarman II and Kulen stone canals to Mount Meru, 1,800 devatas, Theravada continuity, and UNESCO conservation',
      km: 'ពីព្រះបាទសូរ្យវរ្ម័នទី២ និងព្រែកជីកថ្មភក់ភ្នំគូលែន ដល់ភ្នំព្រះសុមេរុ ទេពធីតា និងការអភិរក្ស UNESCO',
    },
    summary: {
      en: 'Deep flagship digital book covering Angkor Wat’s theology, 34 km quarry transport canals, stabilizing moat, five lotus towers, eight narrative bas-relief galleries, 16th-century IMA inscriptions, and APSARA conservation.',
      km: 'សៀវភៅសិក្សាស៊ីជម្រៅអំពីប្រាសាទអង្គរវត្ត៖ ប្រវត្តិ វិស្វកម្មព្រែកជីកដឹកថ្ម គូទឹក ប្រាង្គទាំងប្រាំ ថែវចម្លាក់ប្រាំបី សិលាចារឹក IMA និងការអភិរក្សអប្សរា។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'angkor-wat' },
    coverAccent: '#7b542f',
    periodIds: ['classical-angkor', 'post-angkor', 'modern-cambodia'],
    chapterCount: 5,
    estimatedReadMinutes: 14,
    wordCountEn: 1850,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['unesco-angkor', 'apsara-authority', 'uchida-shimoda-quarries', 'gap-lidar-evans', 'cik-efeo', 'efeo-khmer-history'],
    relatedLandmarkIds: ['angkor-wat', 'phnom-kulen', 'west-baray'],
    relatedProvinceIds: ['siem-reap'],
    audioArticleId: 'book:book-angkor-wat',
    load: () => import('./books/book-angkor-wat').then((m) => m.BOOK_ANGKOR_WAT),
  },
  {
    id: 'book-prehistoric-cambodia',
    bookNumber: 'Book I',
    collectionId: 'cambodian-history',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Prehistoric Cambodia: From Laang Spean to the Iron Age',
      km: 'កម្ពុជាសម័យបុរេប្រវត្តិ៖ ពីល្អាងស្ពានដល់យុគសម័យដែក',
    },
    subtitle: {
      en: 'Pleistocene cave dwellers, Hoabinhian foragers, circular earthworks, and metalworking communities',
      km: 'អ្នករស់នៅល្អាងភ្នំ វប្បធម៌ហ្វាប៊ិញ ភូមិមូល និងសង្គមយុគសំរឹទ្ធិ-ដែក',
    },
    summary: {
      en: 'Traces 71,000 years of Cambodian prehistory from Laang Spean and Samrong Sen through the Memot circular earthworks and Iron Age cemeteries of Phum Snay and Prohear.',
      km: 'តាមដានប្រវត្តិ ៧១.០០០ ឆ្នាំនៃបុរេប្រវត្តិកម្ពុជា ពីល្អាងស្ពាន និងសំរោងសែន ដល់ភូមិមូលមេមត់ ភូមិស្នាយ និងប្រហ៊ា។',
    },
    coverPhotoEntity: { scope: 'provinces', entityId: 'battambang' },
    coverAccent: '#5c4b37',
    periodIds: ['prehistoric-funan'],
    chapterCount: 3,
    estimatedReadMinutes: 10,
    wordCountEn: 1400,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['fcpm-laang-spean', 'efeo-khmer-history', 'national-museum-kh', 'cks-khmer-studies'],
    relatedLandmarkIds: ['phnom-sampeau', 'tonle-sap'],
    relatedProvinceIds: ['battambang', 'kampong-chhnang', 'tboung-khmum', 'banteay-meanchey', 'prey-veng'],
    audioArticleId: 'book:book-prehistoric-cambodia',
    load: () => import('./books/book-prehistoric-cambodia').then((m) => m.BOOK_PREHISTORIC_CAMBODIA),
  },
  {
    id: 'book-funan-early-kingdoms',
    bookNumber: 'Book II',
    collectionId: 'cambodian-history',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Funan and Early Kingdoms of the Mekong Delta',
      km: 'អាណាចក្រហ្វូណន និងនគរដំបូងនៃដីសណ្តទន្លេមេគង្គ',
    },
    subtitle: {
      en: 'Angkor Borei, Phnom Da, LOMAP excavations, maritime trade, and Chinese chronicles',
      km: 'អង្គរបុរី ភ្នំដា កំណាយ LOMAP ពាណិជ្ជកម្មសមុទ្រ និងកំណត់ត្រាចិន',
    },
    summary: {
      en: 'Explores Southeast Asia’s earliest documented urban civilization at Angkor Borei and Phnom Da, maritime trade linking Rome to China, and modern scholarly debate over Funan’s mandala structure.',
      km: 'ស្វែងយល់ពីអរិយធម៌ទីក្រុងដំបូងនៅអង្គរបុរី និងភ្នំដា ពាណិជ្ជកម្មសមុទ្រអន្តរជាតិ និងការពិភាក្សាវិទ្យាសាស្ត្រអំពីហ្វូណន។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'phnom-da' },
    coverAccent: '#7c5132',
    periodIds: ['prehistoric-funan'],
    chapterCount: 2,
    estimatedReadMinutes: 9,
    wordCountEn: 1150,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['lomap-angkor-borei', 'unesco-tentative-kh', 'efeo-khmer-history', 'national-museum-kh', 'chandler-vickery-history'],
    relatedLandmarkIds: ['phnom-da'],
    relatedProvinceIds: ['takeo', 'prey-veng', 'kampot'],
    audioArticleId: 'book:book-funan-early-kingdoms',
    load: () => import('./books/book-funan-early-kingdoms').then((m) => m.BOOK_FUNAN_EARLY_KINGDOMS),
  },
  {
    id: 'book-chenla-pre-angkor',
    bookNumber: 'Book III',
    collectionId: 'cambodian-history',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Chenla and Pre-Angkor Cambodia: Isanapura & Early Khmer Inscriptions',
      km: 'សម័យចេនឡា និងកម្ពុជាមុនអង្គរ៖ ឦសានបុរៈ និងសិលាចារឹកខ្មែរដំបូងៗ',
    },
    subtitle: {
      en: 'Sambor Prei Kuk, Isanavarman I, the 611 CE Old Khmer stele, and Queen Jayadevi',
      km: 'សំបូរព្រៃគុក ព្រះបាទឦសានវរ្ម័នទី១ សិលាចារឹកឆ្នាំ ៦១១ និងព្រះនាងជ័យទេវី',
    },
    summary: {
      en: 'Examines the shift inland to Isanapura (Sambor Prei Kuk), octagonal brick sanctuaries, Cambodia’s oldest dated Old Khmer inscription (K.557/600, 611 CE), and the transition to Angkor.',
      km: 'សិក្សាពីរាជធានីឦសានបុរៈ (សំបូរព្រៃគុក) ប្រាង្គឥដ្ឋប្រាំបីជ្រុង សិលាចារឹកខ្មែរបុរាណចំណាស់បំផុតឆ្នាំ ៦១១ និងអន្តរកាលទៅអង្គរ។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'sambor-prei-kuk' },
    coverAccent: '#8a4a2b',
    periodIds: ['chenla'],
    chapterCount: 2,
    estimatedReadMinutes: 8,
    wordCountEn: 1050,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['unesco-sambor', 'cik-efeo', 'chandler-vickery-history', 'efeo-khmer-history'],
    relatedLandmarkIds: ['sambor-prei-kuk', 'phnom-da'],
    relatedProvinceIds: ['kampong-thom', 'takeo', 'kratie'],
    audioArticleId: 'book:book-chenla-pre-angkor',
    load: () => import('./books/book-chenla-pre-angkor').then((m) => m.BOOK_CHENLA_PRE_ANGKOR),
  },
  {
    id: 'book-khmer-empire',
    bookNumber: 'Book IV',
    collectionId: 'khmer-empire',
    depthLevel: 'deep-exploration',
    title: {
      en: 'The Khmer Empire: Angkor at the Zenith of Southeast Asia',
      km: 'អាណាចក្រខ្មែរ៖ សម័យអង្គរដ៏រុងរឿងបំផុតនៃអាស៊ីអាគ្នេយ៍',
    },
    subtitle: {
      en: 'Jayavarman II on Phnom Kulen, Roluos, Yasodharapura, Koh Ker, Suryavarman II, Jayavarman VII, and multi-causal transformation',
      km: 'ជ័យវរ្ម័នទី២ រលួស យសោធរបុរៈ កោះកេរ សូរ្យវរ្ម័នទី២ ជ័យវរ្ម័នទី៧ និងការផ្លាស់ប្តូរចម្រុះកត្តានៃអង្គរ',
    },
    summary: {
      en: 'Four deep chapters tracing six centuries of Angkorian statecraft, monument building, hospital and road networks, and modern paleoclimate research explaining Angkor’s gradual transformation.',
      km: 'ជំពូកស៊ីជម្រៅទាំងបួនបកស្រាយប្រាំមួយសតវត្សនៃអាណាចក្រអង្គរ មន្ទីរពេទ្យ-ផ្លូវរាជ្យ និងភស្តុតាងអាកាសធាតុនៃការផ្លាស់ប្តូរអង្គរ។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'bayon' },
    coverAccent: '#2c4a3e',
    periodIds: ['early-angkor', 'classical-angkor', 'bayon-late-angkor'],
    chapterCount: 4,
    estimatedReadMinutes: 14,
    wordCountEn: 1850,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['unesco-angkor', 'apsara-authority', 'gap-lidar-evans', 'cik-efeo', 'chandler-vickery-history'],
    relatedLandmarkIds: ['phnom-kulen', 'bakong', 'koh-ker', 'angkor-wat', 'bayon', 'ta-prohm', 'preah-khan'],
    relatedProvinceIds: ['siem-reap', 'preah-vihear', 'banteay-meanchey'],
    audioArticleId: 'book:book-khmer-empire',
    load: () => import('./books/book-khmer-empire').then((m) => m.BOOK_KHMER_EMPIRE),
  },
  {
    id: 'book-post-angkor-cambodia',
    bookNumber: 'Book V',
    collectionId: 'cambodian-history',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Post-Angkor Cambodia: Longvek, Oudong & Maritime Trade',
      km: 'កម្ពុជាសម័យក្រោយអង្គរ៖ លង្វែក ឧត្តុង្គ និងពាណិជ្ជកម្មសមុទ្រ',
    },
    subtitle: {
      en: 'Cosmopolitan river capitals, King Ang Chan’s Angkor Wat renewal, Oudong’s stupas, and Theravada resilience',
      km: 'រាជធានីពាណិជ្ជកម្មតាមទន្លេ ការស្តារអង្គរវត្តសតវត្សទី ១៦ ឧត្តុង្គ និងវប្បធម៌ថេរវាទ',
    },
    summary: {
      en: 'Re-examines Cambodia’s 15th to 19th centuries through Longvek’s global commerce, Oudong’s 250-year capital era, village monastery literacy, and King Ang Duong’s reforms.',
      km: 'ពិនិត្យសតវត្សទី ១៥ ដល់ទី ១៩ តាមរយៈពាណិជ្ជកម្មលង្វែក រាជធានីឧត្តុង្គ វត្តអារាមថេរវាទ និងកំណែទម្រង់ព្រះបាទអង្គឌួង។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'oudong' },
    coverAccent: '#6b4c35',
    periodIds: ['post-angkor'],
    chapterCount: 2,
    estimatedReadMinutes: 8,
    wordCountEn: 980,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['chandler-vickery-history', 'cik-efeo', 'unesco-tentative-kh'],
    relatedLandmarkIds: ['oudong', 'wat-phnom', 'angkor-wat'],
    relatedProvinceIds: ['kandal', 'kampong-chhnang', 'phnom-penh'],
    audioArticleId: 'book:book-post-angkor-cambodia',
    load: () => import('./books/book-post-angkor-cambodia').then((m) => m.BOOK_POST_ANGKOR_CAMBODIA),
  },
  {
    id: 'book-french-protectorate',
    bookNumber: 'Book VI',
    collectionId: 'cambodian-history',
    depthLevel: 'deep-exploration',
    title: {
      en: 'The French Protectorate in Cambodia (1863–1953)',
      km: 'សម័យអាណាព្យាបាលបារាំងនៅកម្ពុជា (១៨៦៣–១៩៥៣)',
    },
    subtitle: {
      en: 'Colonial rule, Phnom Penh urbanism, EFEO conservation, Chuon Nath’s Dictionary, and independence',
      km: 'រដ្ឋបាលអាណានិគម នគរូបនីយកម្មភ្នំពេញ ការអភិរក្សអង្គរ សម្តេច ជួន ណាត និងឯករាជ្យជាតិ',
    },
    summary: {
      en: 'Covers ninety years from King Norodom’s 1863 treaty through the 1907 border settlement, Henri Marchal’s Banteay Srei anastylosis, the 1942 Umbrella War, and November 9, 1953 independence.',
      km: 'គ្របដណ្តប់ ៩០ ឆ្នាំ ពីសន្ធិសញ្ញា ១៨៦៣ ដល់សន្ធិសញ្ញា ១៩០៧ បច្ចេកទេសអាណាស្ទីឡូស សង្គ្រាមឆត្រ ១៩៤២ និងឯករាជ្យ ៩ វិច្ឆិកា ១៩៥៣។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'national-museum-of-cambodia' },
    coverAccent: '#4b5563',
    periodIds: ['modern-cambodia'],
    chapterCount: 2,
    estimatedReadMinutes: 8,
    wordCountEn: 960,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['chandler-vickery-history', 'efeo-khmer-history', 'persee-befeo', 'national-museum-kh'],
    relatedLandmarkIds: ['royal-palace', 'national-museum-of-cambodia', 'banteay-srei'],
    relatedProvinceIds: ['phnom-penh', 'siem-reap', 'battambang'],
    audioArticleId: 'book:book-french-protectorate',
    load: () => import('./books/book-french-protectorate').then((m) => m.BOOK_FRENCH_PROTECTORATE),
  },
  {
    id: 'book-modern-cambodia',
    bookNumber: 'Book VII',
    collectionId: 'cambodian-history',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Independence and Modern Cambodia (1953–Present)',
      km: 'ឯករាជ្យជាតិ និងកម្ពុជាសម័យទំនើប (១៩៥៣–បច្ចុប្បន្ន)',
    },
    subtitle: {
      en: 'Sangkum modernism, civil conflict and Democratic Kampuchea, the 1991 Paris Peace Agreements, and contemporary heritage',
      km: 'សង្គមរាស្ត្រនិយម វិបត្តិសង្គ្រាមនិងរបបខ្មែរក្រហម កិច្ចព្រមព្រៀងប៉ារីស ១៩៩១ និងកម្ពុជាបច្ចុប្បន្ន',
    },
    summary: {
      en: 'Balanced, evidence-based modern history from New Khmer Architecture and the ECCC/DC-Cam record of 1975–1979 through the 1991 Paris Accords, 1993 Constitution, and 2025 UNESCO inscriptions.',
      km: 'ប្រវត្តិសាស្ត្រសម័យទំនើបផ្អែកលើភស្តុតាង ពីស្ថាបត្យកម្មខ្មែរទំនើប កំណត់ត្រា ECCC/DC-Cam កិច្ចព្រមព្រៀងប៉ារីស និងបេតិកភណ្ឌ UNESCO។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'independence-monument' },
    coverAccent: '#1f4e45',
    periodIds: ['modern-cambodia'],
    chapterCount: 3,
    estimatedReadMinutes: 10,
    wordCountEn: 1280,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['chandler-vickery-history', 'dccam', 'eccc-cambodia', 'unesco-memorial-sites-2025', 'bophana-center'],
    relatedLandmarkIds: ['independence-monument', 'tuol-sleng-museum'],
    relatedProvinceIds: ['phnom-penh', 'siem-reap', 'preah-sihanouk'],
    audioArticleId: 'book:book-modern-cambodia',
    load: () => import('./books/book-modern-cambodia').then((m) => m.BOOK_MODERN_CAMBODIA),
  },
  {
    id: 'book-great-temples',
    bookNumber: 'Architectural Compendium',
    collectionId: 'temples-architecture',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Great Temples of Cambodia Beyond Angkor Wat',
      km: 'មហាប្រាសាទបុរាណកម្ពុជាក្រៅពីអង្គរវត្ត',
    },
    subtitle: {
      en: 'Bayon, Ta Prohm, Preah Khan, Banteay Srei, Baphuon, Roluos, Koh Ker, Preah Vihear, Banteay Chhmar & Beng Mealea',
      km: 'បាយ័ន តាព្រហ្ម ព្រះខ័ន បន្ទាយស្រី បាពួន រលួស កោះកេរ ព្រះវិហារ បន្ទាយឆ្មារ និងបឹងមាលា',
    },
    summary: {
      en: 'Individually researched historical, architectural, and conservation profiles of Cambodia’s greatest temples across Siem Reap, Preah Vihear, Banteay Meanchey, and Takeo.',
      km: 'ការសិក្សាដាច់ដោយឡែកអំពីប្រវត្តិ ស្ថាបត្យកម្ម និងការអភិរក្សមហាប្រាសាទសំខាន់ៗទូទាំងកម្ពុជា។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'preah-vihear-temple' },
    coverAccent: '#824c2e',
    periodIds: ['early-angkor', 'classical-angkor', 'bayon-late-angkor'],
    chapterCount: 3,
    estimatedReadMinutes: 11,
    wordCountEn: 1380,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['unesco-angkor', 'unesco-preah-vihear', 'unesco-koh-ker', 'unesco-tentative-kh', 'apsara-authority'],
    relatedLandmarkIds: ['bayon', 'ta-prohm', 'preah-khan', 'banteay-srei', 'baphuon', 'koh-ker', 'preah-vihear-temple', 'banteay-chhmar', 'beng-mealea'],
    relatedProvinceIds: ['siem-reap', 'preah-vihear', 'banteay-meanchey', 'takeo'],
    audioArticleId: 'book:book-great-temples',
    load: () => import('./books/book-great-temples').then((m) => m.BOOK_GREAT_TEMPLES),
  },
  {
    id: 'book-everyday-life-angkor',
    bookNumber: 'Social History',
    collectionId: 'everyday-life-society',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Everyday Life in Ancient Angkor & Zhou Daguan’s Account',
      km: 'ជីវភាពប្រចាំថ្ងៃនៅអង្គរបុរាណ និងកំណត់ត្រាជីវ តាក្វាន់',
    },
    subtitle: {
      en: 'Timber stilt homes, women-led markets, rice farming, religion, and critical analysis of the 1296–1297 memoir',
      km: 'ផ្ទះឈើខ្ពស់ផុតពីដី ទីផ្សារដឹកនាំដោយស្ត្រី កសិកម្ម សាសនា និងការពិចារណាលើកំណត់ត្រាឆ្នាំ ១២៩៦–១២៩៧',
    },
    summary: {
      en: 'Reconstructs daily life in 13th-century Angkor Thom by pairing Zhou Daguan’s eyewitness memoir (Peter Harris tr.) with Bayon bas-reliefs and household excavations.',
      km: 'ស្វែងយល់ពីជីវភាពប្រជាជនអង្គរនាសតវត្សទី ១៣ តាមរយៈកំណត់ត្រា ជីវ តាក្វាន់ ចម្លាក់បាយ័ន និងបុរាណវិទ្យា។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'bayon' },
    coverAccent: '#4a6042',
    periodIds: ['bayon-late-angkor'],
    chapterCount: 2,
    estimatedReadMinutes: 8,
    wordCountEn: 1050,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['zhou-daguan-harris', 'apsara-authority', 'gap-lidar-evans'],
    relatedLandmarkIds: ['bayon', 'angkor-thom'],
    relatedProvinceIds: ['siem-reap'],
    audioArticleId: 'book:book-everyday-life-angkor',
    load: () => import('./books/book-everyday-life-angkor').then((m) => m.BOOK_EVERYDAY_LIFE_ANGKOR),
  },
  {
    id: 'book-khmer-engineering',
    bookNumber: 'Engineering Monograph',
    collectionId: 'ancient-engineering',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Ancient Khmer Engineering: Hydraulics, Stone Masonry & LiDAR',
      km: 'វិស្វកម្មខ្មែរបុរាណ៖ ធារាសាស្ត្រ សំណង់ថ្ម និង LiDAR',
    },
    subtitle: {
      en: 'West & East Barays, corbelled arches, laterite science, Spean Praptos, and Greater Angkor urban planning',
      km: 'បារាយណ៍ខាងលិច-ខាងកើត ដំបូលកោងតម្រួត ថ្មបាយក្រៀម ស្ពានកំពង់ក្តី និងផែនការទីក្រុងអង្គរ',
    },
    summary: {
      en: 'Explores how Khmer civil engineers built gravity-fed barays, corbelled stone vaults and bridges, and watershed-scale urban grids revealed by airborne LiDAR.',
      km: 'បកស្រាយពីវិស្វកម្មបារាយណ៍ ដំបូលនិងស្ពានថ្មតម្រួត និងប្លង់ទីក្រុងអង្គរដែលរកឃើញដោយ LiDAR។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'neak-pean' },
    coverAccent: '#255360',
    periodIds: ['early-angkor', 'classical-angkor', 'bayon-late-angkor'],
    chapterCount: 2,
    estimatedReadMinutes: 8,
    wordCountEn: 980,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['gap-lidar-evans', 'uchida-shimoda-quarries', 'apsara-authority'],
    relatedLandmarkIds: ['west-baray', 'kampong-kdei-bridge', 'phnom-kulen'],
    relatedProvinceIds: ['siem-reap'],
    audioArticleId: 'book:book-khmer-engineering',
    load: () => import('./books/book-khmer-engineering').then((m) => m.BOOK_KHMER_ENGINEERING),
  },
  {
    id: 'book-provincial-histories',
    bookNumber: 'Regional Atlas Book',
    collectionId: 'provincial-histories',
    depthLevel: 'deep-exploration',
    title: {
      en: 'The 25 Provinces & Capital of Cambodia: Regional Histories & Identities',
      km: 'ប្រវត្តិ និងអត្តសញ្ញាណនៃ ២៥ រាជធានី-ខេត្តរបស់កម្ពុជា',
    },
    subtitle: {
      en: 'All 24 provinces and Phnom Penh across the Central Plains, Tonle Sap Basin, Coast, and Highlands',
      km: 'ទាំង ២៤ ខេត្ត និងរាជធានីភ្នំពេញ តាមតំបន់ភូមិសាស្ត្រទាំងបួននៃកម្ពុជា',
    },
    summary: {
      en: 'Regional synthesis of history, administrative evolution, geography, heritage landmarks, and local specialties across all 25 Cambodian provincial-level divisions.',
      km: 'ការសិក្សាតាមភូមិភាគអំពីប្រវត្តិ រដ្ឋបាល ភូមិសាស្ត្រ បេតិកភណ្ឌ និងសេដ្ឋកិច្ចនៃ ២៥ រាជធានី-ខេត្ត។',
    },
    coverPhotoEntity: { scope: 'provinces', entityId: 'phnom-penh' },
    coverAccent: '#234c43',
    periodIds: ['prehistoric-funan', 'chenla', 'classical-angkor', 'post-angkor', 'modern-cambodia'],
    chapterCount: 3,
    estimatedReadMinutes: 10,
    wordCountEn: 1320,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['nis-cips-2024', 'ncdd-gazetteer-2023', 'odc-cambodia'],
    relatedLandmarkIds: ['royal-palace', 'angkor-wat', 'preah-vihear-temple', 'bokor-mountain'],
    relatedProvinceIds: ['phnom-penh', 'siem-reap', 'battambang', 'kampot', 'tboung-khmum', 'mondulkiri'],
    audioArticleId: 'book:book-provincial-histories',
    load: () => import('./books/book-provincial-histories').then((m) => m.BOOK_PROVINCIAL_HISTORIES),
  },
  {
    id: 'book-cambodian-culture-arts',
    bookNumber: 'Living Heritage',
    collectionId: 'culture-arts-literature',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Cambodian Traditional Arts, Architecture, Textiles, Cuisine & Literature',
      km: 'សិល្បៈប្រពៃណី ស្ថាបត្យកម្ម វាយនភណ្ឌ ម្ហូបអាហារ និងអក្សរសាស្ត្រខ្មែរ',
    },
    subtitle: {
      en: 'UNESCO living traditions, traditional stilt homes, Krama & Sampot Hol, Khmer cuisine, and Krom Ngoy',
      km: 'សិល្បៈ UNESCO ផ្ទះឈើប្រពៃណី ក្រមា-សំពត់ហូល ម្ហូបខ្មែរ និងកវីក្រមង៉ុយ',
    },
    summary: {
      en: 'Comprehensive guide to Cambodia’s seven UNESCO intangible traditions, climate-adapted wooden houses, woven Krama and silk ikat, kroeung culinary balance, and literary classics.',
      km: 'មគ្គុទ្ទេសក៍ស៊ីជម្រៅអំពីបេតិកភណ្ឌអរូបី UNESCO ទាំង ៧ ផ្ទះប្រពៃណីខ្មែរ ក្រមា-សូត្រ ម្ហូបខ្មែរ និងអក្សរសាស្ត្រ។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'royal-palace' },
    coverAccent: '#7e3b3b',
    periodIds: ['classical-angkor', 'post-angkor', 'modern-cambodia'],
    chapterCount: 2,
    estimatedReadMinutes: 8,
    wordCountEn: 1020,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['unesco-ich-kh', 'yosothor', 'bophana-center'],
    relatedLandmarkIds: ['royal-palace', 'silver-pagoda'],
    relatedProvinceIds: ['phnom-penh', 'kandal', 'takeo', 'kampot'],
    audioArticleId: 'book:book-cambodian-culture-arts',
    load: () => import('./books/book-cambodian-culture-arts').then((m) => m.BOOK_CAMBODIAN_CULTURE_ARTS),
  },
  {
    id: 'book-cambodia-geography-nature',
    bookNumber: 'Geography & Peoples',
    collectionId: 'geography-nature',
    depthLevel: 'deep-exploration',
    title: {
      en: 'Cambodia’s Physical Geography, Rivers, Wildlife & Diverse Communities',
      km: 'ភូមិសាស្ត្រធម្មជាតិ ទន្លេ សត្វព្រៃ និងសហគមន៍ចម្រុះនៃកម្ពុជា',
    },
    subtitle: {
      en: 'Mekong–Tonle Sap reversal, Phnom Aural, Cardamom rainforests, IUCN species, and indigenous peoples',
      km: 'ទន្លេមេគង្គ-ទន្លេសាប ភ្នំឱរ៉ាល់ ជួរភ្នំក្រវាញ សត្វព្រៃ IUCN និងជនជាតិដើមភាគតិច',
    },
    summary: {
      en: 'Explains Cambodia’s seasonal hydrology, mountain and marine ecosystems, critically endangered wildlife, and respectful demographics of Bunong, Tampuan, Jarai, Kreung, Kouy, Brao, and Cham communities.',
      km: 'ពន្យល់ពីជលសាស្ត្រមេគង្គ-ទន្លេសាប អេកូឡូស៊ីភ្នំនិងសមុទ្រ សត្វព្រៃ IUCN និងសហគមន៍ជនជាតិដើមភាគតិច និងចាម។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'tonle-sap' },
    coverAccent: '#1c5b4c',
    periodIds: ['modern-cambodia'],
    chapterCount: 2,
    estimatedReadMinutes: 8,
    wordCountEn: 1020,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['mrc-mekong', 'odc-cambodia', 'moe-cambodia', 'iucn-redlist'],
    relatedLandmarkIds: ['tonle-sap', 'phnom-aural', 'kampi-mekong-dolphins', 'koh-rong'],
    relatedProvinceIds: ['kampong-speu', 'koh-kong', 'kratie', 'mondulkiri', 'ratanakiri'],
    audioArticleId: 'book:book-cambodia-geography-nature',
    load: () => import('./books/book-cambodia-geography-nature').then((m) => m.BOOK_CAMBODIA_GEOGRAPHY_NATURE),
  },
  {
    id: 'book-mythology-legends',
    bookNumber: 'Folklore & Tradition',
    collectionId: 'mythology-traditions',
    depthLevel: 'full-article',
    title: {
      en: 'Cambodian Mythology, Naga Traditions & Geographic Legends',
      km: 'ទេវកថា ប្រពៃណីនាគ និងរឿងព្រេងភូមិសាស្ត្រខ្មែរ',
    },
    subtitle: {
      en: 'Preah Thong & Neang Neak, Wat Phnom, Preah Ko & Preah Keo, and Yeak Laom folklore',
      km: 'ព្រះថោង-នាងនាគ វត្តភ្នំ ព្រះគោព្រះកែវ និងរឿងព្រេងបឹងយក្សឡោម',
    },
    summary: {
      en: 'Curated Cambodian cultural narratives explicitly distinguished as traditional legend and folklore rather than literal historical fact.',
      km: 'ប្រជុំរឿងព្រេងប្រពៃណីខ្មែរ ដែលបែងចែកយ៉ាងច្បាស់ពីភស្តុតាងប្រវត្តិសាស្ត្រ។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'yeak-laom-lake' },
    coverAccent: '#5b3c6b',
    periodIds: ['prehistoric-funan', 'classical-angkor', 'post-angkor'],
    chapterCount: 2,
    estimatedReadMinutes: 6,
    wordCountEn: 760,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['yosothor', 'cks-khmer-studies', 'efeo-khmer-history'],
    relatedLandmarkIds: ['yeak-laom-lake', 'wat-phnom'],
    relatedProvinceIds: ['phnom-penh', 'ratanakiri', 'takeo'],
    audioArticleId: 'book:book-mythology-legends',
    load: () => import('./books/book-mythology-legends').then((m) => m.BOOK_MYTHOLOGY_LEGENDS),
  },
  {
    id: 'book-khmer-writing-epigraphy',
    bookNumber: 'Language & Script',
    collectionId: 'epigraphy-language',
    depthLevel: 'full-article',
    title: {
      en: 'Khmer Language, Writing History & Ancient Inscriptions',
      km: 'ប្រវត្តិភាសា អក្សរសាស្ត្រខ្មែរ និងសិលាចារឹកបុរាណ',
    },
    subtitle: {
      en: 'From 611 CE Old Khmer steles and Pallava script to Chuon Nath’s Dictionary and Unicode',
      km: 'ពីសិលាចារឹកខ្មែរបុរាណឆ្នាំ ៦១១ ដល់វចនានុក្រមសម្តេច ជួន ណាត និងយូនីកូដ',
    },
    summary: {
      en: 'Traces 1,400 years of Khmer epigraphy, Old and Middle Khmer phonology, palm-leaf manuscripts, and modern script standardization.',
      km: 'តាមដាន ១.៤០០ ឆ្នាំនៃសិលាចារឹកខ្មែរ ការវិវត្តភាសា សាស្ត្រាស្លឹករឹត និងអក្សរខ្មែរទំនើប។',
    },
    coverPhotoEntity: { scope: 'landmarks', entityId: 'sambor-prei-kuk' },
    coverAccent: '#3d4f63',
    periodIds: ['chenla', 'classical-angkor', 'post-angkor', 'modern-cambodia'],
    chapterCount: 1,
    estimatedReadMinutes: 5,
    wordCountEn: 580,
    translationReviewStatus: 'native-khmer-review-needed',
    sourceIds: ['cik-efeo', 'efeo-khmer-history', 'yosothor'],
    relatedLandmarkIds: ['sambor-prei-kuk', 'angkor-wat'],
    relatedProvinceIds: ['takeo', 'siem-reap', 'phnom-penh'],
    audioArticleId: 'book:book-khmer-writing-epigraphy',
    load: () => import('./books/book-khmer-writing-epigraphy').then((m) => m.BOOK_KHMER_WRITING_EPIGRAPHY),
  },
];

/**
 * Lightweight summary counts for DigitalLibraryPage hero/banner metrics
 * so the default Books tab does not eagerly bundle full events, inscriptions, or sources datasets.
 * Kept strictly in sync by tests/unit/library-and-history.test.ts.
 */
export const LIBRARY_OVERVIEW_COUNTS = {
  historicalEvents: 39,
  khmerInscriptions: 12,
  verifiedSources: 36,
} as const;

export const DIGITAL_LIBRARY_BY_ID: Record<string, DigitalBookCatalogEntry> = Object.fromEntries(
  DIGITAL_LIBRARY_CATALOG.map((b) => [b.id, b]),
);

const bookCache = new Map<string, DigitalBook>();

export async function loadDigitalBook(bookId: string): Promise<DigitalBook | null> {
  const cached = bookCache.get(bookId);
  if (cached) return cached;
  const entry = DIGITAL_LIBRARY_BY_ID[bookId];
  if (!entry) return null;
  const loaded = await entry.load();
  bookCache.set(bookId, loaded);
  return loaded;
}

export async function loadAllDigitalBooks(): Promise<DigitalBook[]> {
  return Promise.all(DIGITAL_LIBRARY_CATALOG.map((entry) => loadDigitalBook(entry.id).then((b) => b!)));
}
