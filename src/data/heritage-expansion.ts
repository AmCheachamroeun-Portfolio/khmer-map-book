import type { LocalizedText } from '@/schemas/atlas.schema';

export interface ArchitecturalStyleRecord {
  id: string;
  name: LocalizedText;
  periodLabel: LocalizedText;
  primaryMaterials: LocalizedText;
  keyCharacteristics: LocalizedText;
  representativeLandmarkIds: string[];
  sourceIds: string[];
}

export interface HistoricalDocumentRecord {
  id: string;
  title: LocalizedText;
  dateLabel: LocalizedText;
  periodId: string;
  documentType: 'archival-photo' | 'epigraphy' | 'historical-map';
  description: LocalizedText;
  imageSrc?: string;
  thumbSrc?: string;
  sourceOrganization: string;
  rightsStatus: string;
  sourceUrl: string;
  relatedLandmarkId?: string;
  relatedProvinceId?: string;
}

export interface CulturalFestivalRecord {
  id: string;
  name: LocalizedText;
  calendarType: 'solar-fixed' | 'lunar-variable';
  timingLabel: LocalizedText;
  historicalBackground: LocalizedText;
  traditionalActivities: LocalizedText;
  regionalNote: LocalizedText;
  relatedProvinceIds: string[];
  sourceIds: string[];
}

export interface CuisineDishRecord {
  id: string;
  name: LocalizedText;
  category: 'curry-soup' | 'noodle-rice' | 'fermented-condiment' | 'regional-specialty' | 'traditional-cake';
  culturalBackground: LocalizedText;
  keyIngredients: LocalizedText;
  regionalAssociation: LocalizedText; // Honest: distinguishes national staples vs documented regional specialties
  preparationOverview: LocalizedText;
  sourceIds: string[];
}

export const KHMER_ARCHITECTURAL_STYLES: ArchitecturalStyleRecord[] = [
  {
    id: 'style-sambor-prei-kuk',
    name: { en: 'Sambor Prei Kuk Style (Pre-Angkorian)', km: 'រចនាបថសំបូរព្រៃគុក (មុនអង្គរ)' },
    periodLabel: { en: 'c. 600 – 650 CE (Chenla Period)', km: 'ប្រហែល គ.ស. ៦០០ – ៦៥០ (សម័យចេនឡា)' },
    primaryMaterials: { en: 'Fired brick bonded with organic resin mortar, sandstone doorframes & lintels', km: 'ឥដ្ឋដុតបិទភ្ជាប់ដោយជ័រធម្មជាតិ គ្រោងទ្វារ និងផ្ដែថ្មភក់' },
    keyCharacteristics: {
      en: 'Octagonal and square brick sanctuary towers (prasat) adorned with flying-palace wall reliefs and deeply arched makara lintels.',
      km: 'ប្រាង្គឥដ្ឋរាងប្រាំបីជ្រុង និងបួនជ្រុង លម្អដោយចម្លាក់វិមានហោះ និងផ្ដែថ្មភក់រាងកោង។',
    },
    representativeLandmarkIds: ['sambor-prei-kuk'],
    sourceIds: ['src-unesco'],
  },
  {
    id: 'style-preah-ko-bakheng',
    name: { en: 'Preah Ko & Bakheng Styles (Early Angkor)', km: 'រចនាបថព្រះគោ និងបាខែង (ដើមអង្គរ)' },
    periodLabel: { en: 'c. 877 – 925 CE', km: 'ប្រហែល គ.ស. ៨៧៧ – ៩២៥' },
    primaryMaterials: { en: 'Brick with lime-sand stucco, laterite stepped terraces, sandstone sanctuaries', km: 'ឥដ្ឋបូកបាយអ ថ្មបាយក្រៀម និងថ្មភក់' },
    keyCharacteristics: {
      en: 'Introduced the stepped temple-mountain (Bakong, Phnom Bakheng) symbolizing Mount Meru alongside elaborate stucco carvings and ancestral shrine rows.',
      km: 'ចាប់ផ្ដើមស្ថាបត្យកម្មប្រាសាទភ្នំជាថ្នាក់ៗ (បាគង ភ្នំបាខែង) តំណាងឱ្យភ្នំព្រះសុមេរុ។',
    },
    representativeLandmarkIds: ['preah-ko', 'bakong', 'phnom-bakheng'],
    sourceIds: ['src-apsara'],
  },
  {
    id: 'style-koh-ker-banteay-srei',
    name: { en: 'Koh Ker & Banteay Srei Styles', km: 'រចនាបថកោះកេរ និងបន្ទាយស្រី' },
    periodLabel: { en: 'c. 921 – 1000 CE', km: 'ប្រហែល គ.ស. ៩២១ – ១០០០' },
    primaryMaterials: { en: 'Monumental grey sandstone & fine-grained rose-pink sandstone', km: 'ថ្មភក់ប្រផេះខ្នាតធំ និងថ្មភក់ពណ៌ផ្កាឈូកម៉ដ្ឋ' },
    keyCharacteristics: {
      en: 'Koh Ker pioneered a 7-tiered stepped pyramid (Prasat Thom), while Banteay Srei perfected intimate miniature scale with jewel-like deeply undercut narrative pediments.',
      km: 'កោះកេរល្បីដោយប្រាង្គពីរ៉ាមីត ៧ ជាន់ រីឯបន្ទាយស្រីល្បីដោយចម្លាក់ហោជាងល្អិតឆ្មារដូចគ្រឿងអលង្ការ។',
    },
    representativeLandmarkIds: ['koh-ker', 'banteay-srei'],
    sourceIds: ['src-unesco', 'src-apsara'],
  },
  {
    id: 'style-angkor-wat',
    name: { en: 'Classical Angkor Wat Style', km: 'រចនាបថអង្គរវត្ត (កំពូលសម័យអង្គរ)' },
    periodLabel: { en: 'c. 1113 – 1175 CE', km: 'ប្រហែល គ.ស. ១១១៣ – ១១៧៥' },
    primaryMaterials: { en: 'Dry-fitted quarry sandstone blocks over laterite cores', km: 'ថ្មភក់កាត់តម្រៀបគ្មានបាយអ លើគ្រឹះថ្មបាយក្រៀម' },
    keyCharacteristics: {
      en: 'Pinnacle of classical symmetry: lotus-bud quincunx towers, continuous corbelled bas-relief galleries, cruciform cloisters, and serene carved devata.',
      km: 'កំពូលនៃស៊ីមេទ្រីស្ថាបត្យកម្មខ្មែរ៖ ប្រាង្គរាងផ្កាឈូក ៥ ថែវចម្លាក់លៀនជាប់គ្នា និងចម្លាក់ទេវតា។',
    },
    representativeLandmarkIds: ['angkor-wat', 'beng-mealea', 'banteay-samre'],
    sourceIds: ['src-unesco', 'src-apsara'],
  },
  {
    id: 'style-bayon',
    name: { en: 'Bayon Style (Mahayana Imperial Architecture)', km: 'រចនាបថបាយ័ន' },
    periodLabel: { en: 'c. 1181 – 1243 CE', km: 'ប្រហែល គ.ស. ១១៨១ – ១២៤៣' },
    primaryMaterials: { en: 'Sandstone superstructures & massive laterite walls and causeways', km: 'ថ្មភក់ និងកំពែង-ស្ពានថ្មបាយក្រៀមធំៗ' },
    keyCharacteristics: {
      en: 'Monumental four-faced Bodhisattva towers, churning-ocean Naga bridges at city gates, monastic complexes (Ta Prohm, Preah Khan), and 102 royal hospitals (arogyasala).',
      km: 'ប្រាង្គមុខបួន ស្ពាននាគកូរសមុទ្រទឹកដោះ ប្រាសាទតាព្រហ្ម ព្រះខ័ន និងមន្ទីរពេទ្យបុរាណ ១០២ កន្លែង។',
    },
    representativeLandmarkIds: ['bayon', 'ta-prohm', 'preah-khan', 'banteay-chhmar'],
    sourceIds: ['src-unesco', 'src-apsara'],
  },
  {
    id: 'style-new-khmer',
    name: { en: 'New Khmer Architecture (Post-Independence Modernism)', km: 'ស្ថាបត្យកម្មខ្មែរសម័យថ្មី' },
    periodLabel: { en: '1953 – 1970 CE', km: 'ឆ្នាំ ១៩៥៣ – ១៩៧០' },
    primaryMaterials: { en: 'Reinforced concrete, passive natural ventilation, reflecting water basins', km: 'បេតុងអាមេ ប្រព័ន្ធខ្យល់ធម្មជាតិ និងអាងទឹកត្រជាក់' },
    keyCharacteristics: {
      en: 'Pioneered by Vann Molyvann and contemporaries, fusing Angkorian spatial geometry, lotus silhouettes, and tropical passive cooling into modern civic architecture.',
      km: 'ត្រួសត្រាយដោយលោក វណ្ណ មូលីវណ្ណ រួមបញ្ចូលស្ថាបត្យកម្មបុរាណខ្មែរ និងភាពទំនើបសមស្របតាមអាកាសធាតុត្រូពិច។',
    },
    representativeLandmarkIds: ['independence-monument'],
    sourceIds: ['src-odc'],
  },
];

export const HISTORICAL_DOCUMENTS: HistoricalDocumentRecord[] = [
  {
    id: 'doc-gsell-angkor-1866',
    title: { en: 'Angkor Wat Western Facade — First Photographic Survey (Émile Gsell)', km: 'រូបថតប្រវត្តិសាស្ត្រប្រាសាទអង្គរវត្តឆ្នាំ ១៨៦៦ (Émile Gsell)' },
    dateLabel: { en: '1866 CE (Doudart de Lagrée Expedition)', km: 'ឆ្នាំ ១៨៦៦' },
    periodId: 'post-angkor',
    documentType: 'archival-photo',
    description: {
      en: 'One of the earliest surviving albumen prints of Angkor Wat, documenting the forest encroachment and intact causeway prior to 20th-century EFEO conservation clearing.',
      km: 'ជារូបថតដំបូងបំផុតមួយនៃប្រាសាទអង្គរវត្ត មុនពេលការសម្អាត និងជួសជុលអភិរក្សក្នុងសតវត្សទី២០។',
    },
    imageSrc: '/images/historical/angkor-wat-1866-gsell.webp',
    thumbSrc: '/images/historical/angkor-wat-1866-gsell-thumb.webp',
    sourceOrganization: 'Wikimedia Commons / BnF Archival Collection',
    rightsStatus: 'Public Domain (Pre-1900 work)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Photographs_of_Angkor_by_%C3%89mile_Gsell',
    relatedLandmarkId: 'angkor-wat',
    relatedProvinceId: 'siem-reap',
  },
  {
    id: 'doc-thomson-angkor-1866',
    title: { en: 'Angkor Wat Inner Gallery & Towers (John Thomson)', km: 'រូបថតប្រាសាទអង្គរវត្តឆ្នាំ ១៨៦៦ (John Thomson)' },
    dateLabel: { en: '1866 CE', km: 'ឆ្នាំ ១៨៦៦' },
    periodId: 'post-angkor',
    documentType: 'archival-photo',
    description: {
      en: 'Scottish photographer John Thomson captured wet-plate collodion negatives of Angkor Wat in 1866, publishing the first photographic monograph on Cambodian monuments in 1867.',
      km: 'រូបថតប្រវត្តិសាស្ត្រថតដោយ John Thomson ក្នុងឆ្នាំ ១៨៦៦ បង្ហាញសភាពដើមនៃប្រាង្គប្រាសាទអង្គរវត្ត។',
    },
    imageSrc: '/images/historical/angkor-wat-1866-thomson.webp',
    thumbSrc: '/images/historical/angkor-wat-1866-thomson-thumb.webp',
    sourceOrganization: 'Wikimedia Commons / Wellcome Collection',
    rightsStatus: 'CC BY 4.0 (Wellcome image)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Angkor_Wat_by_John_Thomson',
    relatedLandmarkId: 'angkor-wat',
    relatedProvinceId: 'siem-reap',
  },
  {
    id: 'doc-thomson-elephants-1866',
    title: { en: 'Terrace of the Elephants, Angkor Thom (1866)', km: 'ព្រះលានជល់ដំរី អង្គរធំ (១៨៦៦)' },
    dateLabel: { en: '1866 CE', km: 'ឆ្នាំ ១៨៦៦' },
    periodId: 'post-angkor',
    documentType: 'archival-photo',
    description: {
      en: 'Archival documentation of the carved elephant processional retaining wall at Angkor Thom prior to modern anastylosis stabilization.',
      km: 'ឯកសាររូបថតប្រវត្តិសាស្ត្រនៃចម្លាក់ដំរីលើព្រះលានជល់ដំរី ក្រុងអង្គរធំ។',
    },
    imageSrc: '/images/historical/terrace-elephants-1866-thomson.webp',
    thumbSrc: '/images/historical/terrace-elephants-1866-thomson-thumb.webp',
    sourceOrganization: 'Wikimedia Commons / Wellcome Collection',
    rightsStatus: 'CC BY 4.0 (Wellcome image)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Elephant_sculpture,_Nakhon_Thom_Wellcome_L0056561.jpg',
    relatedLandmarkId: 'terrace-of-the-elephants',
    relatedProvinceId: 'siem-reap',
  },
  {
    id: 'doc-royal-palace-1900',
    title: { en: 'Original Wooden Throne Hall of the Royal Palace, Phnom Penh', km: 'ព្រះទីនាំងទេវាវិនិច្ឆ័យឈើដើម ព្រះបរមរាជវាំងភ្នំពេញ (ប្រហែល ១៩០០)' },
    dateLabel: { en: 'c. 1900 CE', km: 'ប្រហែលឆ្នាំ ១៩០០' },
    periodId: 'modern-cambodia',
    documentType: 'archival-photo',
    description: {
      en: 'Documents the earlier timber Throne Hall built under King Norodom (1869–1870) before it was dismantled in 1915 and replaced with the masonry Throne Hall inaugurated in 1919.',
      km: 'បង្ហាញព្រះទីនាំងទេវាវិនិច្ឆ័យសាងសង់ពីឈើក្នុងរាជ្យព្រះបាទនរោត្តម មុនពេលសាងសង់ថ្មីពីថ្មក្នុងឆ្នាំ ១៩១៧–១៩១៩។',
    },
    imageSrc: '/images/historical/royal-palace-1900-throne-hall.webp',
    thumbSrc: '/images/historical/royal-palace-1900-throne-hall-thumb.webp',
    sourceOrganization: 'Wikimedia Commons / Archival Postcard Collection',
    rightsStatus: 'Public Domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Historic_photographs_of_the_Royal_Palace,_Phnom_Penh',
    relatedLandmarkId: 'royal-palace',
    relatedProvinceId: 'phnom-penh',
  },
  {
    id: 'doc-stele-k600-angkor-borei',
    title: { en: 'Old Khmer Inscription K.600 (Angkor Borei, 611 CE)', km: 'សិលាចារឹកខ្មែរបុរាណ K.600 (អង្គរបុរី គ.ស. ៦១១)' },
    dateLabel: { en: '611 CE (533 Śaka)', km: 'គ.ស. ៦១១ (មហាសករាជ ៥៣៣)' },
    periodId: 'chenla',
    documentType: 'epigraphy',
    description: {
      en: 'The earliest securely dated inscription written in the Old Khmer language, recording endowments of land, livestock, and orchards to a sanctuary in Angkor Borei (Takeo).',
      km: 'ជាសិលាចារឹកភាសាខ្មែរបុរាណមានកាលបរិច្ឆេទចាស់ជាងគេបំផុត រកឃើញនៅអង្គរបុរី ខេត្តតាកែវ។',
    },
    sourceOrganization: 'Corpus des Inscriptions du Cambodge (EFEO / CISK)',
    rightsStatus: 'Scholarly Epigraphic Record (Metadata & Educational Summary)',
    sourceUrl: 'https://www.efeo.fr/',
    relatedLandmarkId: 'phnom-da',
    relatedProvinceId: 'takeo',
  },
  {
    id: 'doc-stele-k449-palhal',
    title: { en: 'Palhal Stele K.449 (Old Khmer & Sanskrit Epigraphy)', km: 'សិលាចារឹកប៉ាល់ហាល់ K.449' },
    dateLabel: { en: '1069 CE', km: 'គ.ស. ១០៦៩' },
    periodId: 'classical-angkor',
    documentType: 'epigraphy',
    description: {
      en: 'Bilingual Sanskrit and Old Khmer sandstone stele documenting royal temple foundations, land grants, and administrative lineages in northwestern Cambodia.',
      km: 'សិលាចារឹកសំស្ក្រឹត និងខ្មែរបុរាណ កត់ត្រាការកសាងប្រាសាទ និងរដ្ឋបាលសម័យអង្គរ។',
    },
    imageSrc: '/images/museum/palhal-old-khmer-stele-k449.webp',
    thumbSrc: '/images/museum/palhal-old-khmer-stele-k449-thumb.webp',
    sourceOrganization: 'National Museum of Cambodia / Wikimedia Commons',
    rightsStatus: 'CC BY-SA (see museum manifest)',
    sourceUrl: 'https://commons.wikimedia.org/',
    relatedProvinceId: 'phnom-penh',
  },
];

export const CAMBODIAN_FESTIVALS: CulturalFestivalRecord[] = [
  {
    id: 'fest-khmer-new-year',
    name: { en: 'Khmer New Year (Chaul Chnam Thmey)', km: 'ពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិ' },
    calendarType: 'solar-fixed',
    timingLabel: { en: 'Solar Calendar: April 13/14 – 15/16 (3 days)', km: 'ប្រតិទិនសុរិយគតិ៖ ថ្ងៃទី ១៣/១៤ – ១៥/១៦ មេសា (៣ ថ្ងៃ)' },
    historicalBackground: {
      en: 'Marks the end of the traditional dry-season harvest and the sun’s transition into Aries (Maha Songkran). Celebrated across three days: Maha Songkran, Wanabot, and Leung Sakk.',
      km: 'ប្រារព្ធក្រោយរដូវច្រូតកាត់ មានរយៈពេល ៣ ថ្ងៃ៖ មហាសង្ក្រាន្ត វារៈវ័នបត និងវារៈឡើងស័ក។',
    },
    traditionalActivities: {
      en: 'Building sand stupas (Phnom Khsach) at pagodas, bathing Buddha statues and elders’ hands with scented water, and traditional folk games (Chol Chhoung, Bos Angkunh, Teanh Prot).',
      km: 'ពូនភ្នំខ្សាច់នៅវត្តអារាម ស្រង់ព្រះ និងជូនពរអ្នកមានគុណ ព្រមទាំងលេងល្បែងប្រជាប្រិយ (ចោលឈូង បោះអង្គញ់ ទាញព្រ័ត្រ)។',
    },
    regionalNote: {
      en: 'Nationwide celebration with major community Songkran gatherings in Siem Reap (Angkor Sankranta), Phnom Penh, and Battambang.',
      km: 'ប្រារព្ធទូទាំងប្រទេស ជាពិសេសអង្គរសង្ក្រាន្តនៅខេត្តសៀមរាប ភ្នំពេញ និងបាត់ដំបង។',
    },
    relatedProvinceIds: ['siem-reap', 'phnom-penh', 'battambang'],
    sourceIds: ['src-unesco'],
  },
  {
    id: 'fest-pchum-ben',
    name: { en: 'Pchum Ben (Ancestors’ Day Festival)', km: 'ពិធីបុណ្យភ្ជុំបិណ្ឌ' },
    calendarType: 'lunar-variable',
    timingLabel: { en: 'Khmer Lunar Calendar: 1st – 15th waning moon of Photrobot (Sept/Oct)', km: 'ប្រតិទិនចន្ទគតិ៖ ១ រោច ដល់ ១៥ រោច ខែភទ្របទ (កញ្ញា/តុលា)' },
    historicalBackground: {
      en: 'A 15-day Buddhist religious observance dedicated to honoring seven generations of ancestors, rooted in Theravada merit-making traditions.',
      km: 'ពិធីបុណ្យសាសនារយៈពេល ១៥ ថ្ងៃ ដើម្បីឧទ្ទិសកុសលជូនបុព្វការីជន ៧ សន្តាន។',
    },
    traditionalActivities: {
      en: 'Dawn offerings of sticky rice balls (Bay Ben) around pagoda shrines, presenting food and Num Ansom cakes to monks, and family reunions in ancestral home provinces.',
      km: 'បោះបាយបិណ្ឌនាពេលទៀបភ្លឺ វេរភត្តាហារ និងនំអន្សមប្រគេនព្រះសង្ឃ និងការជួបជុំគ្រួសារតាមស្រុកកំណើត។',
    },
    regionalNote: {
      en: 'Observed in every pagoda nationwide; notable buffalo-racing folk tradition at Vihear Suor (Kandal) on the final day.',
      km: 'ប្រារព្ធគ្រប់វត្តអារាមទូទាំងប្រទេស និងមានពិធីប្រណាំងក្របីនៅវត្តវិហារសួគ៌ ខេត្តកណ្ដាល។',
    },
    relatedProvinceIds: ['kandal', 'phnom-penh', 'takeo'],
    sourceIds: ['src-unesco'],
  },
  {
    id: 'fest-bon-om-touk',
    name: { en: 'Water Festival (Bon Om Touk)', km: 'ព្រះរាជពិធីបុណ្យអុំទូក បណ្ដែតប្រទីប និងសំពះព្រះខែ អកអំបុក' },
    calendarType: 'lunar-variable',
    timingLabel: { en: 'Khmer Lunar Calendar: 14th waxing to 1st waning moon of Kadeuk (Nov)', km: 'ប្រតិទិនចន្ទគតិ៖ ១៤ កើត ១៥ កើត និង ១ រោច ខែកត្តិក (វិច្ឆិកា)' },
    historicalBackground: {
      en: 'Marks the extraordinary annual hydrological reversal of the Tonle Sap River back toward the Mekong and commemorates the historic Khmer naval fleets carved on Bayon and Banteay Chhmar reliefs.',
      km: 'អបអរសាទរដំណើរទឹកទន្លេសាបហូរត្រឡប់ចេញទៅមេគង្គវិញ និងរំឭកគុណកងទ័ពជើងទឹកបុរាណខ្មែរ។',
    },
    traditionalActivities: {
      en: 'Longboat races (Toung Ngo) along the Chaktomuk riverfront, illuminated floating lanterns (Bandaet Pratip), and eating flattened new-harvest rice (Ambok) during Sampeah Preah Khae.',
      km: 'ការប្រណាំងទូកង នៅមុខព្រះបរមរាជវាំង បណ្ដែតប្រទីប និងពិធីអកអំបុក សំពះព្រះខែ។',
    },
    regionalNote: {
      en: 'Primary royal ceremony at Phnom Penh’s Chaktomuk confluence, with major regional races in Siem Reap, Battambang, and Kampong Cham.',
      km: 'ប្រារព្ធធំនៅទន្លេចតុមុខភ្នំពេញ និងមានការប្រណាំងទូកតាមខេត្តសៀមរាប បាត់ដំបង កំពង់ចាម។',
    },
    relatedProvinceIds: ['phnom-penh', 'siem-reap', 'battambang', 'kampong-cham'],
    sourceIds: ['src-mrc'],
  },
  {
    id: 'fest-royal-ploughing',
    name: { en: 'Royal Ploughing Ceremony (Preah Reach Pithi Chrot Preah Neangkol)', km: 'ព្រះរាជពិធីច្រត់ព្រះនង្គ័ល' },
    calendarType: 'lunar-variable',
    timingLabel: { en: 'Khmer Lunar Calendar: 4th waning moon of Pisakh (May)', km: 'ប្រតិទិនចន្ទគតិ៖ ៤ រោច ខែពិសាខ (ឧសភា)' },
    historicalBackground: {
      en: 'Ancient agrarian ritual signaling the official start of Cambodia’s wet-season rice-planting calendar.',
      km: 'ព្រះរាជពិធីប្រពៃណីកសិកម្មបុរាណ ប្រកាសបើករដូវធ្វើស្រែចម្ការ។',
    },
    traditionalActivities: {
      en: 'Sacred royal oxen plough ceremonial furrows and choose among seven offered trays (rice, corn, beans, sesame, grass, water, wine) to symbolically forecast the coming harvest.',
      km: 'គោឧសភរាជភ្ជួរដីពិធី និងបរិភោគគ្រឿងផ្សងប្រផ្នូល ៧ មុខ ដើម្បីទស្សន៍ទាយភោគផលកសិកម្មប្រចាំឆ្នាំ។',
    },
    regionalNote: {
      en: 'Traditionally held at Veal Preah Meru beside the Royal Palace in Phnom Penh or hosted in rotating provincial capitals.',
      km: 'ប្រារព្ធនៅវាលព្រះមេរុ ភ្នំពេញ ឬផ្លាស់ប្ដូរវេនតាមបណ្ដាខេត្តនានា។',
    },
    relatedProvinceIds: ['phnom-penh'],
    sourceIds: ['src-odc'],
  },
  {
    id: 'fest-visak-bochea',
    name: { en: 'Visak Bochea Day', km: 'ពិធីបុណ្យវិសាខបូជា' },
    calendarType: 'lunar-variable',
    timingLabel: { en: 'Khmer Lunar Calendar: Full moon (15th waxing) of Pisakh (May)', km: 'ប្រតិទិនចន្ទគតិ៖ ថ្ងៃ ១៥ កើត ខែពិសាខ (ឧសភា)' },
    historicalBackground: {
      en: 'UNESCO-recognized Buddhist holy day commemorating the birth, enlightenment, and Parinirvana of Siddhartha Gautama Buddha.',
      km: 'ថ្ងៃបុណ្យព្រះពុទ្ធសាសនាអន្តរជាតិ រំឭកថ្ងៃប្រសូត ត្រាស់ដឹង និងបរិនិព្វាននៃព្រះសម្មាសម្ពុទ្ធ។',
    },
    traditionalActivities: {
      en: 'Candlelight circumambulation (Vien Tien) around temple halls, chanting, and pilgrimage to Phnom Udong’s stupa relics.',
      km: 'ដង្ហែប្រទក្សិណ ថ្វាយផ្កាធូបទៀន និងធម្មយាត្រាទៅភ្នំឧត្ដុង្គ។',
    },
    regionalNote: {
      en: 'Observed in Buddhist pagodas across Cambodia, with major national pilgrimage gatherings at Phnom Udong (Kandal/Kampong Speu border).',
      km: 'ប្រារព្ធនៅតាមវត្តអារាមទូទាំងប្រទេស និងមានពិធីធំនៅភ្នំឧត្ដុង្គ។',
    },
    relatedProvinceIds: ['kandal', 'phnom-penh'],
    sourceIds: ['src-unesco'],
  },
];

export const CAMBODIAN_CUISINE: CuisineDishRecord[] = [
  {
    id: 'dish-amok-trey',
    name: { en: 'Amok Trey (Steamed Freshwater Fish Curry)', km: 'អាម៉ុកត្រី' },
    category: 'curry-soup',
    culturalBackground: {
      en: 'Widely celebrated as a signature dish of Cambodian culinary heritage, showcasing the delicate balance of kroeung aromatic paste, coconut cream, and Mekong freshwater fish.',
      km: 'ជាម្ហូបប្រពៃណីដ៏ល្បីល្បាញរបស់កម្ពុជា ផ្សំឡើងពីគ្រឿងបុក ខ្ទិះដូង និងត្រីទឹកសាប។',
    },
    keyIngredients: {
      en: 'Freshwater fish fillet, yellow kroeung (lemongrass, galangal, turmeric, kaffir lime zest), coconut milk, slok ngor (noni leaves), steamed in banana-leaf cups.',
      km: 'សាច់ត្រីទឹកសាប គ្រឿងបុក (គល់ស្លឹកគ្រៃ រំដេង រមៀត សំបកក្រូចសើច) ខ្ទិះដូង ស្លឹកញ ចំហុយក្នុងកន្ទោងស្លឹកចេក។',
    },
    regionalAssociation: {
      en: 'Prepared nationwide across Cambodia (not exclusive to any single province).',
      km: 'ចម្អិន និងពេញនិយមទូទាំងប្រទេសកម្ពុជា។',
    },
    preparationOverview: {
      en: 'Aromatic kroeung is folded with thick coconut cream and fish, cradled over blanched noni leaves inside folded banana leaves, and gently steamed to a custard-like texture.',
      km: 'កូរគ្រឿងជាមួយខ្ទិះដូង និងសាច់ត្រី ដាក់ទ្រាប់ស្លឹកញក្នុងកន្ទោងស្លឹកចេក រួចចំហុយរហូតឆ្អិនក្រអូបឈ្ងុយ។',
    },
    sourceIds: ['src-odc'],
  },
  {
    id: 'dish-nom-banh-chok',
    name: { en: 'Nom Banh Chok (Khmer Rice Noodles)', km: 'នំបញ្ចុក' },
    category: 'noodle-rice',
    culturalBackground: {
      en: 'Traditional hand-fermented rice noodles eaten across Cambodia for breakfast and communal gatherings, paired with fragrant green fish gravy (Samlor Khmer).',
      km: 'អាហារប្រពៃណីខ្មែរដ៏ពេញនិយមទទួលទានពេលព្រឹក និងក្នុងពិធីបុណ្យនានា ជាមួយទឹកសម្លប្រហើរ។',
    },
    keyIngredients: {
      en: 'Fresh rice vermicelli, pounded freshwater fish broth, lemongrass, fingerroot (krachai), turmeric, crisp raw banana blossom, water lily stems, and herbs.',
      km: 'សរសៃនំបញ្ចុក សាច់ត្រីបុក គ្រឿងខ្ទឹម គល់ស្លឹកគ្រៃ ខ្ជាយ លាយបន្លែស្រស់ (ត្រយូងចេក ព្រលិត សណ្ដែកគួរ)។',
    },
    regionalAssociation: {
      en: 'Shared across all provinces, with distinctive local broth variations (e.g., Kampot’s fish-sauce-dressed style and Siem Reap/Battambang styles).',
      km: 'ពេញនិយមទូទាំងប្រទេស ដោយមានរសជាតិទឹកសម្លប្រចាំតំបន់ខ្លះៗ (ដូចជានំបញ្ចុកទឹកត្រីកំពត)។',
    },
    preparationOverview: {
      en: 'Soaked rice is stone-milled, steamed, and extruded into fine noodles served chilled under warm fish-and-herb gravy with abundant crisp greens.',
      km: 'កិនម្សៅអង្ករធ្វើសរសៃនំស្រស់ ទទួលទានជាមួយទឹកសម្លត្រីក្រអូប និងបន្លែស្រស់ច្រើនមុខ។',
    },
    sourceIds: ['src-odc'],
  },
  {
    id: 'dish-samlor-korko',
    name: { en: 'Samlor Korko (Traditional Mixed-Vegetable Stirred Soup)', km: 'សម្លកកូរ' },
    category: 'curry-soup',
    culturalBackground: {
      en: 'Considered one of Cambodia’s oldest household dishes, reflecting rural garden abundance and the foundational role of toasted ground rice (angkor ling) and prahok.',
      km: 'ជាសម្លបុរាណដ៏សំខាន់បំផុតមួយក្នុងផ្ទះបាយខ្មែរ បង្ហាញពីភាពសម្បូរបែបនៃបន្លែធម្មជាតិ។',
    },
    keyIngredients: {
      en: 'Green kroeung, toasted ground rice, prahok, unripe papaya, pumpkin, green banana, eggplant, drumstick leaves (moringa), and catfish or pork.',
      km: 'គ្រឿងបុក អង្ករលីង ប្រហុក ល្ហុងខ្ចី ល្ពៅ ចេកខ្ចី ត្រប់ ស្លឹកម្រុម និងត្រី ឬសាច់ជ្រូក។',
    },
    regionalAssociation: {
      en: 'National staple found in rural and urban households throughout Cambodia.',
      km: 'ម្ហូបប្រចាំថ្ងៃទូទាំងប្រទេសកម្ពុជា។',
    },
    preparationOverview: {
      en: 'Kroeung and protein are sautéed before simmering layered seasonal vegetables and thickening gently with fragrant toasted rice powder.',
      km: 'ឆាគ្រឿងជាមួយប្រហុក និងសាច់ រួចរំងាស់បន្លែចម្រុះ និងដាក់អង្ករលីងឱ្យខាប់ឈ្ងុយ។',
    },
    sourceIds: ['src-odc'],
  },
  {
    id: 'dish-kampot-pepper-crab',
    name: { en: 'Kdam Chaa Mrech Kampot (Stir-Fried Crab with Green Kampot Pepper)', km: 'ក្ដាមឆាម្រេចខ្ចីកំពត' },
    category: 'regional-specialty',
    culturalBackground: {
      en: 'Documented coastal specialty uniting blue swimming crab harvested from the Gulf of Thailand with freshly picked green peppercorn clusters from Kampot and Kep.',
      km: 'ម្ហូបពិសេសប្រចាំតំបន់ឆ្នេរសមុទ្រ រួមផ្សំក្ដាមសេះស្រស់ និងម្រេចខ្ចីដាំដុះនៅកំពត-កែប។',
    },
    keyIngredients: {
      en: 'Fresh blue swimming crab, young green Kampot peppercorn clusters on the vine, garlic, shallots, oyster/fish sauce.',
      km: 'ក្ដាមសេះស្រស់ កញ្ចុំម្រេចខ្ចីកំពត ខ្ទឹមស និងទឹកត្រី។',
    },
    regionalAssociation: {
      en: 'Closely associated with Kep Crab Market and coastal Kampot Province.',
      km: 'ផ្សារភ្ជាប់យ៉ាងជិតស្និទ្ធនឹងផ្សារក្ដាមខេត្តកែប និងខេត្តកំពត។',
    },
    preparationOverview: {
      en: 'Crabs are flash-seared over high heat with bruised fresh green peppercorn racemes so the aromatic oils coat the shell and sweet meat.',
      km: 'ឆាក្ដាមស្រស់ភ្លើងខ្លាំងជាមួយម្រេចខ្ចីទាំងទង ដើម្បីបញ្ចេញក្លិនក្រអូបប្រហើរ។',
    },
    sourceIds: ['src-odc'],
  },
  {
    id: 'dish-prahok',
    name: { en: 'Prahok (Traditional Fermented Freshwater Fish Paste)', km: 'ប្រហុក' },
    category: 'fermented-condiment',
    culturalBackground: {
      en: 'Essential seasonal preservation craft tied to the Tonle Sap fish migration (trey riel) in December–January, ensuring year-round protein and umami across Cambodian cuisine.',
      km: 'សិល្បៈរក្សាទុកត្រីតាមរដូវទឹកស្រកបឹងទន្លេសាប (ខែធ្នូ–មករា) ជាគ្រឿងផ្សំមូលដ្ឋាននៃម្ហូបខ្មែរ។',
    },
    keyIngredients: {
      en: 'Small seasonal freshwater fish (primarily trey riel) and sea salt, naturally sun-dried and fermented in earthenware jars.',
      km: 'ត្រីរៀលទឹកសាប និងអំបិល ហាលថ្ងៃ និងផ្អាប់ធម្មជាតិក្នុងពាង។',
    },
    regionalAssociation: {
      en: 'Produced widely around the Tonle Sap River and Lake (notably Kandal, Kampong Chhnang, Siem Reap, Battambang).',
      km: 'ផលិតច្រើននៅតាមដងទន្លេសាប និងជុំវិញបឹងទន្លេសាប (កណ្ដាល កំពង់ឆ្នាំង សៀមរាប បាត់ដំបង)។',
    },
    preparationOverview: {
      en: 'Cleaned fish are salted, pressed, sun-cured, and aged for months before being used in soups, dips (Prahok Ktis), or roasted in banana leaves.',
      km: 'សម្អាតត្រី ប្រឡាក់អំបិល ហាលថ្ងៃ និងផ្អាប់ទុកជាច្រើនខែ សម្រាប់ស្ល ឬធ្វើប្រហុកខ្ទិះ។',
    },
    sourceIds: ['src-mrc'],
  },
  {
    id: 'dish-kralan',
    name: { en: 'Kralan (Bamboo-Roasted Sticky Rice)', km: 'ក្រឡាន' },
    category: 'traditional-cake',
    culturalBackground: {
      en: 'Traditional rural harvest delicacy slow-roasted inside young bamboo tubes over glowing embers during the cool dry season.',
      km: 'នំប្រពៃណីជនបទដុតក្នុងបំពង់ឫស្សីនារដូវច្រូតកាត់។',
    },
    keyIngredients: {
      en: 'Glutinous rice, freshly grated coconut, black beans, palm sugar, pinch of salt, young aromatic bamboo culms.',
      km: 'អង្ករដំណើប សាច់ដូងកោស សណ្ដែកខ្មៅ ស្ករត្នោត អំបិល និងបំពង់ឫស្សីខ្ចី។',
    },
    regionalAssociation: {
      en: 'Prepared nationwide, with renowned roadside bamboo-roasting villages in Kratie (Thma Krae) and Battambang.',
      km: 'ផលិតទូទាំងប្រទេស និងល្បីល្បាញជាពិសេសនៅភូមិថ្មគ្រែ ខេត្តក្រចេះ និងខេត្តបាត់ដំបង។',
    },
    preparationOverview: {
      en: 'Soaked sticky rice and coconut-bean filling are packed into bamboo sections, stoppered with banana leaf, and rotated over charcoal until fragrant.',
      km: 'ច្រកអង្ករដំណើប ដូង និងសណ្ដែកចូលបំពង់ឫស្សី រួចដុតលើរងើកភ្លើងរហូតឆ្អិនក្រអូប។',
    },
    sourceIds: ['src-odc'],
  },
];
