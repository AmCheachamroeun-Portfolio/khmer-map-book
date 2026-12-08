import type { HistoricalPeriod } from '@/schemas/atlas.schema';

export const HISTORICAL_PERIODS: HistoricalPeriod[] = [
  {
    id: 'prehistoric-funan',
    name: {
      en: 'Prehistoric & Funan Era',
      km: 'សម័យបុរេប្រវត្តិ និងសម័យហ្វូណន',
    },
    dateRange: {
      en: 'c. 1st – 6th Century CE',
      km: 'ប្រហែលសតវត្សទី១ – ទី៦ នៃគ.ស.',
    },
    startYear: 50,
    endYear: 550,
    associatedRulers: [
      { en: 'Kaundinya & Soma (legendary founders)', km: 'ព្រះបាទកៅណ្ឌិន្យ និងព្រះនាងសោមា' },
      { en: 'Rudravarman (r. c. 514–539 CE)', km: 'ព្រះបាទរុទ្រវរ្ម័ន' },
    ],
    summary: {
      en: 'Early maritime trade polities centered in the lower Mekong Delta and Angkor Borei (modern Takeo), alongside Neolithic circular earthworks in the eastern red-soil plateaus of Memot. Sanskrit epigraphy, canal networks, and early Hindu-Buddhist brick shrines emerged during this formative period.',
      km: 'អាណាចក្រពាណិជ្ជកម្មសមុទ្រដំបូងដែលមានមជ្ឈមណ្ឌលនៅតំបន់ដីសណ្តទន្លេមេគង្គ និងអង្គរបុរី (ខេត្តតាកែវបច្ចុប្បន្ន) រួមជាមួយភូមិមូលបុរេប្រវត្តិនៅមេមត់។ សិលាចារឹកសំស្ក្រឹត ប្រព័ន្ធព្រែកជីក និងប្រាសាទឥដ្ឋដំបូងៗបានចាប់ផ្តើមលេចឡើង។',
    },
    culturalMilestones: [
      { en: 'Canal networks linking Angkor Borei to the Mekong Delta port of Oc Eo', km: 'ប្រព័ន្ធព្រែកជីកតភ្ជាប់អង្គរបុរីទៅកំពង់ផែអូរកែវ' },
      { en: 'Earliest surviving Khmer brick architecture and Vishnuite sculpture at Phnom Da', km: 'ស្ថាបត្យកម្មប្រាសាទឥដ្ឋ និងចម្លាក់ព្រះវិស្ណុដំបូងៗនៅភ្នំដា' },
      { en: 'Neolithic circular earthworks documented across Memot and the eastern plateau', km: 'ភូមិមូលបុរេប្រវត្តិនៅស្រុកមេមត់ និងខ្ពង់រាបភាគខាងកើត' },
    ],
    uncertaintyNote: {
      en: 'Funan is known primarily from Chinese diplomatic chronicles and archaeological excavations; its exact territorial extent and internal political structure remain subjects of ongoing scholarly debate.',
      km: 'ព័ត៌មានអំពីហ្វូណនភាគច្រើនបានមកពីកំណត់ត្រាការទូតចិន និងកំណាយបុរាណវិទ្យា ហើយវិសាលភាពដែនដីពិតប្រាកដនៅតែជាប្រធានបទស្រាវជ្រាវ។',
    },
    color: '#8B6F4E',
    sourceIds: ['unesco-tentative-kh', 'odc-cambodia'],
  },
  {
    id: 'chenla',
    name: {
      en: 'Chenla Period',
      km: 'សម័យចេនឡា',
    },
    dateRange: {
      en: 'c. 6th – 8th Century CE',
      km: 'ប្រហែលសតវត្សទី៦ – ទី៨ នៃគ.ស.',
    },
    startYear: 550,
    endYear: 802,
    associatedRulers: [
      { en: 'Bhavavarman I', km: 'ព្រះបាទភវវរ្ម័នទី១' },
      { en: 'Ishanavarman I (r. c. 616–637 CE)', km: 'ព្រះបាទឦសានវរ្ម័នទី១' },
      { en: 'Jayavarman I (r. c. 657–681 CE)', km: 'ព្រះបាទជ័យវរ្ម័នទី១' },
    ],
    summary: {
      en: 'Inland Khmer polities consolidated north of the Mekong Delta, establishing the monumental brick capital of Ishanapura (Sambor Prei Kuk) in Kampong Thom and sacred cave shrines like Phnom Chhngok. The earliest dated Old Khmer inscriptions appear in this era.',
      km: 'រដ្ឋខ្មែរដីគោកបានរីកចម្រើនឡើង ដោយកសាងរាជធានីឦសានបុរៈ (សំបូរព្រៃគុក) នៅខេត្តកំពង់ធំ និងប្រាសាទល្អាងភ្នំឈ្ងោក។ សិលាចារឹកភាសាខ្មែរបុរាណដែលមានកាលបរិច្ឆេទចាស់ជាងគេបានលេចឡើងក្នុងសម័យនេះ។',
    },
    culturalMilestones: [
      { en: 'Construction of octagonal brick towers at Sambor Prei Kuk (Ishanapura)', km: 'ការសាងសង់ប្រាសាទឥដ្ឋរាងប្រាំបីជ្រុងនៅសំបូរព្រៃគុក' },
      { en: 'Earliest dated Old Khmer script inscription (611 CE, Angkor Borei)', km: 'សិលាចារឹកភាសាខ្មែរបុរាណមានកាលបរិច្ឆេទដំបូងគេ (គ.ស. ៦១១)' },
      { en: 'Development of distinct pre-Angkorian lintel carving and sandstone statuary', km: 'ការអភិវឌ្ឍចម្លាក់ផ្តែរ និងបដិមាថ្មភក់មុនសម័យអង្គរ' },
    ],
    uncertaintyNote: {
      en: 'Historians note that "Chenla" likely encompassed shifting confederations of regional principalities rather than a single continuously centralized kingdom.',
      km: 'ប្រវត្តិវិទូយល់ឃើញថា «ចេនឡា» អាចជាសម្ព័ន្ធភាពនៃនគរតំបន់ច្រើនជាងរាជាណាចក្រមជ្ឈការតែមួយជាប់លាប់។',
    },
    color: '#A5824E',
    sourceIds: ['unesco-sambor', 'unesco-tentative-kh'],
  },
  {
    id: 'early-angkor',
    name: {
      en: 'Early Angkor & Roluos Era',
      km: 'សម័យដើមអង្គរ និងរលួស',
    },
    dateRange: {
      en: '802 – 968 CE',
      km: 'គ.ស. ៨០២ – ៩៦៨',
    },
    startYear: 802,
    endYear: 968,
    associatedRulers: [
      { en: 'Jayavarman II (r. c. 802–835)', km: 'ព្រះបាទជ័យវរ្ម័នទី២' },
      { en: 'Indravarman I (r. 877–889)', km: 'ព្រះបាទឥន្ទ្រវរ្ម័នទី១' },
      { en: 'Yasovarman I (r. 889–910)', km: 'ព្រះបាទយសោវរ្ម័នទី១' },
      { en: 'Jayavarman IV (r. 928–941)', km: 'ព្រះបាទជ័យវរ្ម័នទី៤' },
      { en: 'Rajendravarman II (r. 944–968)', km: 'ព្រះបាទរាជេន្ទ្រវរ្ម័នទី២' },
    ],
    summary: {
      en: 'Following the consecration of Jayavarman II on Phnom Kulen in 802 CE, Khmer kings established Hariharalaya (Roluos), founded Yasodharapura around Phnom Bakheng, briefly moved the capital to Koh Ker, and engineered monumental reservoirs (barays) and stepped temple-mountains.',
      km: 'បន្ទាប់ពីពិធីរាជាភិសេកព្រះបាទជ័យវរ្ម័នទី២ នៅភ្នំគូលែនក្នុងឆ្នាំ ៨០២ ព្រះមហាក្សត្រខ្មែរបានកសាងរាជធានីហរិហរាល័យ (រលួស) យសោធរបុរៈជុំវិញភ្នំបាខែង កោះកេរ និងប្រព័ន្ធបារាយណ៍ធំៗ។',
    },
    culturalMilestones: [
      { en: '802 CE consecration of the Angkorian polity on Mahendraparvata (Phnom Kulen)', km: 'ពិធីប្រកាសឯករាជ្យ និងស្ថាបនាអាណាចក្រអង្គរនៅភ្នំគូលែន (គ.ស. ៨០២)' },
      { en: 'First sandstone temple-mountain at Bakong and founding of Yasodharapura at Phnom Bakheng', km: 'ប្រាសាទភ្នំថ្មភក់ដំបូងនៅបាគង និងរាជធានីយសោធរបុរៈនៅភ្នំបាខែង' },
      { en: 'Seven-tiered pyramid of Prasat Thom at Koh Ker (928–944 CE)', km: 'ប្រាសាទប្រាង្គប្រាំពីរជាន់នៅកោះកេរ (គ.ស. ៩២៨–៩៤៤)' },
    ],
    color: '#6B7D5C',
    sourceIds: ['unesco-angkor', 'unesco-koh-ker', 'apsara-authority'],
  },
  {
    id: 'classical-angkor',
    name: {
      en: 'Classical Angkor Era',
      km: 'សម័យមហានគររុងរឿង',
    },
    dateRange: {
      en: '967 – 1150 CE',
      km: 'គ.ស. ៩៦៧ – ១១៥០',
    },
    startYear: 967,
    endYear: 1150,
    associatedRulers: [
      { en: 'Jayavarman V (r. 968–1001)', km: 'ព្រះបាទជ័យវរ្ម័នទី៥' },
      { en: 'Suryavarman I (r. 1006–1050)', km: 'ព្រះបាទសូរ្យវរ្ម័នទី១' },
      { en: 'Udayadityavarman II (r. 1050–1066)', km: 'ព្រះបាទឧទ័យាទិត្យវរ្ម័នទី២' },
      { en: 'Suryavarman II (r. 1113–c. 1150)', km: 'ព្រះបាទសូរ្យវរ្ម័នទី២' },
    ],
    summary: {
      en: 'The architectural apogee of classical Khmer stone engineering: pink-sandstone filigree at Banteay Srei, full-sandstone mountain temples at Ta Keo and Baphuon, provincial sanctuaries from Preah Vihear to Phnom Chisor and Battambang, culminating in Angkor Wat.',
      km: 'សម័យកំពូលនៃស្ថាបត្យកម្មថ្មភក់ខ្មែរ រួមមានចម្លាក់ល្អិតប្រណីតនៅបន្ទាយស្រី ប្រាសាទតាកែវ បាពួន ប្រាសាទព្រះវិហារ ភ្នំជីសូរ និងកំពូលស្ថាបត្យកម្មប្រាសាទអង្គរវត្ត។',
    },
    culturalMilestones: [
      { en: 'Exquisite pink sandstone reliefs at Banteay Srei (consecrated 967 CE)', km: 'ចម្លាក់ថ្មភក់ផ្កាឈូកដ៏ល្អិតល្អន់នៅប្រាសាទបន្ទាយស្រី (គ.ស. ៩៦៧)' },
      { en: 'Cliff-top sanctuary construction at Preah Vihear and hill temples at Phnom Chisor & Phnom Banan', km: 'ការកសាងប្រាសាទព្រះវិហារលើកំពូលភ្នំដងរែក ភ្នំជីសូរ និងភ្នំបាណន់' },
      { en: 'Construction of Angkor Wat under Suryavarman II (early 12th century)', km: 'ការសាងសង់ប្រាសាទអង្គរវត្តក្រោមរាជ្យព្រះបាទសូរ្យវរ្ម័នទី២' },
    ],
    color: '#193C34',
    sourceIds: ['unesco-angkor', 'unesco-preah-vihear', 'apsara-authority'],
  },
  {
    id: 'bayon-late-angkor',
    name: {
      en: 'Bayon & Late Angkor Era',
      km: 'សម័យបាយ័ន និងចុងអង្គរ',
    },
    dateRange: {
      en: '1181 – 1431 CE',
      km: 'គ.ស. ១១៨១ – ១៤៣១',
    },
    startYear: 1181,
    endYear: 1431,
    associatedRulers: [
      { en: 'Jayavarman VII (r. 1181–c. 1218)', km: 'ព្រះបាទជ័យវរ្ម័នទី៧' },
      { en: 'Indravarman II (r. c. 1218–1243)', km: 'ព្រះបាទឥន្ទ្រវរ្ម័នទី២' },
      { en: 'Jayavarman VIII (r. 1243–1295)', km: 'ព្រះបាទជ័យវរ្ម័នទី៨' },
    ],
    summary: {
      en: 'Under Jayavarman VII, Cambodia saw an unprecedented Mahayana Buddhist building program: the walled city of Angkor Thom, Bayon with its monumental face towers, Ta Prohm, Preah Khan, Banteay Kdei, Banteay Chhmar, Wat Nokor, and royal highways equipped with hospitals and resthouses.',
      km: 'ក្រោមរាជ្យព្រះបាទជ័យវរ្ម័នទី៧ កម្ពុជាបានកសាងសំណង់ព្រះពុទ្ធសាសនាមហាយានដ៏មហិមា រួមមានក្រុងអង្គរធំ ប្រាសាទបាយ័ន តាព្រហ្ម ព្រះខ័ន បន្ទាយក្តី បន្ទាយឆ្មារ វត្តនគរ មន្ទីរពេទ្យ និងធម្មសាលា។',
    },
    culturalMilestones: [
      { en: 'Founding of Angkor Thom and the Bayon state temple with enigmatic stone face towers', km: 'ការកសាងក្រុងអង្គរធំ និងប្រាសាទបាយ័នដែលមានកំពូលមុខបួន' },
      { en: 'Monastic complexes at Ta Prohm (1186), Preah Khan (1191), and Banteay Chhmar', km: 'បរិវេណវត្តអារាមតាព្រហ្ម (១១៨៦) ព្រះខ័ន (១១៩១) និងបន្ទាយឆ្មារ' },
      { en: 'Gradual transition to Theravada Buddhism and southward shift toward the Mekong confluence', km: 'ការផ្លាស់ប្តូរជាលំដាប់ទៅព្រះពុទ្ធសាសនាថេរវាទ និងការរំកិលមជ្ឈមណ្ឌលមកតំបន់ចតុមុខ' },
    ],
    color: '#466D7D',
    sourceIds: ['unesco-angkor', 'apsara-authority', 'unesco-tentative-kh'],
  },
  {
    id: 'post-angkor',
    name: {
      en: 'Post-Angkor (Chaktomuk, Longvek & Oudong)',
      km: 'សម័យក្រោយអង្គរ (ចតុមុខ លង្វែក និងឧត្តុង្គ)',
    },
    dateRange: {
      en: '1431 – 1863 CE',
      km: 'គ.ស. ១៤៣១ – ១៨៦៣',
    },
    startYear: 1431,
    endYear: 1863,
    associatedRulers: [
      { en: 'Ponhea Yat (15th century)', km: 'ព្រះបាទពញាយ៉ាត' },
      { en: 'Ang Chan I (16th century)', km: 'ព្រះបាទអង្គចន្ទទី១' },
      { en: 'Chey Chettha II (17th century)', km: 'ព្រះបាទជ័យជេដ្ឋាទី២' },
      { en: 'Ang Duong (r. 1848–1860)', km: 'ព្រះបាទអង្គឌួង' },
    ],
    summary: {
      en: 'Cambodia’s royal capitals shifted to the riverine trade nexus of Chaktomuk (Phnom Penh), Longvek, and the sacred hills of Oudong. Theravada Buddhist pagodas, Pali literature, classical Khmer dance, and vibrant river trade flourished while Angkor Wat remained an active pilgrimage sanctuary.',
      km: 'រាជធានីខ្មែរបានផ្លាស់មកតំបន់ជួបជុំទន្លេចតុមុខ (ភ្នំពេញ) លង្វែក និងភ្នំឧត្តុង្គ។ វត្តអារាមពុទ្ធសាសនាថេរវាទ អក្សរសិល្ប៍ និងពាណិជ្ជកម្មតាមដងទន្លេបានរីកចម្រើន ខណៈអង្គរវត្តនៅតែជាទីសក្ការៈសំខាន់។',
    },
    culturalMilestones: [
      { en: 'Founding of Wat Phnom and the Chaktomuk capital at the four-river confluence', km: 'ការកសាងវត្តភ្នំ និងរាជធានីចតុមុខនៅចំណុចប្រសព្វទន្លេបួនមុខ' },
      { en: 'Royal stupas and Buddhist monasteries established across Phnom Oudong (1618–1866)', km: 'ព្រះចេតិយរាជវង្ស និងវត្តអារាមនៅភ្នំឧត្តុង្គ (១៦១៨–១៨៦៦)' },
      { en: 'Continued religious stewardship and 16th-century inscriptions inside Angkor Wat', km: 'ការថែរក្សា និងសិលាចារឹកសតវត្សទី១៦ ក្នុងប្រាសាទអង្គរវត្ត' },
    ],
    color: '#7A5B47',
    sourceIds: ['unesco-tentative-kh', 'odc-cambodia'],
  },
  {
    id: 'modern-cambodia',
    name: {
      en: 'Modern Cambodia & Heritage Stewardship',
      km: 'សម័យទំនើប និងការអភិរក្សបេតិកភណ្ឌ',
    },
    dateRange: {
      en: '1866 – Present',
      km: 'គ.ស. ១៨៦៦ – បច្ចុប្បន្ន',
    },
    startYear: 1866,
    endYear: 2026,
    associatedRulers: [
      { en: 'King Norodom (r. 1860–1904)', km: 'ព្រះបាទនរោត្តម' },
      { en: 'King Father Norodom Sihanouk (Independence, 1953)', km: 'ព្រះបាទសម្តេចព្រះនរោត្តម សីហនុ' },
      { en: 'King Norodom Sihamoni (r. 2004–present)', km: 'ព្រះករុណាព្រះបាទសម្តេចព្រះបរមនាថ នរោត្តម សីហមុនី' },
    ],
    summary: {
      en: 'From the construction of the Royal Palace (1866) and the National Museum (1920), to Independence in 1953, New Khmer Architecture (Independence Monument by Vann Molyvann), recovery after the tragic 1975–1979 Khmer Rouge era, and UNESCO inscriptions of Angkor (1992), Preah Vihear (2008), Sambor Prei Kuk (2017), and Koh Ker (2023).',
      km: 'ចាប់ពីការកសាងព្រះបរមរាជវាំង (១៨៦៦) និងសារមន្ទីរជាតិ (១៩២០) ដល់ឯករាជ្យជាតិឆ្នាំ១៩៥៣ ស្ថាបត្យកម្មខ្មែរទំនើប (វិមានឯករាជ្យដោយលោក វណ្ណ ម៉ូលីវណ្ណ) ការស្តារប្រទេសឡើងវិញ និងការចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO។',
    },
    culturalMilestones: [
      { en: 'Royal Palace (1866) & National Museum of Cambodia (1920) established in Phnom Penh', km: 'ការកសាងព្រះបរមរាជវាំង (១៨៦៦) និងសារមន្ទីរជាតិកម្ពុជា (១៩២០)' },
      { en: 'Independence of Cambodia (9 November 1953) & Independence Monument (1958)', km: 'ឯករាជ្យជាតិកម្ពុជា (៩ វិច្ឆិកា ១៩៥៣) និងវិមានឯករាជ្យ (១៩៥៨)' },
      { en: 'UNESCO World Heritage inscriptions: Angkor (1992), Preah Vihear (2008), Sambor Prei Kuk (2017), Koh Ker (2023)', km: 'ការចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO៖ អង្គរ (១៩៩២) ព្រះវិហារ (២០០៨) សំបូរព្រៃគុក (២០១៧) កោះកេរ (២០២៣)' },
    ],
    color: '#2F5E52',
    sourceIds: ['unesco-angkor', 'unesco-preah-vihear', 'unesco-sambor', 'unesco-koh-ker', 'odc-cambodia'],
  },
];
