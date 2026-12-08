import type { LocalizedText } from '@/schemas/atlas.schema';

export type CulturalCategory =
  | 'festival'
  | 'performing-arts'
  | 'music'
  | 'craft-textile'
  | 'language-literature'
  | 'architecture-living'
  | 'cuisine';

export interface CulturalArticle {
  id: string;
  title: LocalizedText;
  category: CulturalCategory;
  unescoInscribedYear?: number;
  summary: LocalizedText;
  details: LocalizedText;
  regionalNote?: LocalizedText;
  associatedProvinceIds: string[];
  sourceIds: string[];
}

export interface UnescoHeritageEntry {
  id: string;
  name: LocalizedText;
  recognitionType: 'world-heritage' | 'intangible-heritage' | 'tentative-list';
  yearLabel: string;
  referenceCode?: string;
  provinceIds: string[];
  landmarkId?: string;
  significance: LocalizedText;
  sourceUrl: string;
}

export const CULTURAL_ARTICLES: CulturalArticle[] = [
  {
    id: 'cult-khmer-new-year',
    title: { en: 'Khmer New Year (Chol Chnam Thmey)', km: 'ពិធីបុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិ' },
    category: 'festival',
    summary: {
      en: 'Celebrated over three days in mid-April at the end of the dry-season harvest, Chol Chnam Thmey marks the solar new year with temple visits, sand-hill building (Poun Phnom Khsach), traditional folk games, and water blessings for elders.',
      km: 'ប្រារព្ធឡើងរយៈពេលបីថ្ងៃនាពាក់កណ្ដាលខែមេសា បុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិបង្ហាញពីការជួបជុំគ្រួសារ ការពូនភ្នំខ្សាច់ ល្បែងប្រជាប្រិយ និងពិធីស្រង់ព្រះ។',
    },
    details: {
      en: 'The three days — Maha Songkran, Virak Wanabat, and Tngai Leung Sak — combine Buddhist merit-making, gratitude to parents and ancestors, and community games such as Bos Angkunh, Chol Chhoung, and Teanh Prot (tugging rituals).',
      km: 'ថ្ងៃទាំងបីគឺ មហាសង្ក្រាន្ត វារៈវ័នបត និងថ្ងៃឡើងស័ក រួមបញ្ចូលការធ្វើបុណ្យទាន ការដឹងគុណមាតាបិតា និងល្បែងប្រជាប្រិយដូចជា បោះអង្គញ់ ចោលឈូង និងទាញព្រ័ត្រ។',
    },
    associatedProvinceIds: ['phnom-penh', 'siem-reap', 'battambang'],
    sourceIds: ['unesco-ich-kh', 'odc-cambodia'],
  },
  {
    id: 'cult-pchum-ben',
    title: { en: 'Pchum Ben (Ancestors’ Day Festival)', km: 'ពិធីបុណ្យភ្ជុំបិណ្ឌ' },
    category: 'festival',
    summary: {
      en: 'A sacred 15-day Buddhist observance in September–October (culminating on the 15th day of the waning moon of Photrobot) when Cambodian families gather at pagodas across the country to offer food and dedicate merit to seven generations of ancestors.',
      km: 'ពិធីបុណ្យព្រះពុទ្ធសាសនាដ៏សំខាន់រយៈពេល ១៥ ថ្ងៃ ក្នុងខែភទ្របទ ដែលប្រជាពលរដ្ឋខ្មែរជួបជុំគ្នាទៅវត្តអារាម ដើម្បីឧទ្ទិសកុសលជូនបុព្វការីជនទាំង ៧ សន្តាន។',
    },
    details: {
      en: 'Early-morning rituals of offering bay ben (sesame-flavored rice balls) around monastery sanctuaries and sharing traditional num ansom (sticky-rice banana-leaf cakes) reinforce deep intergenerational ties between urban and rural communities.',
      km: 'ពិធីបោះបាយបិណ្ឌពេលព្រឹកព្រលឹម និងការវេចនំអន្សមបង្ហាញពីកតញ្ញូតាធម៌ និងសាមគ្គីភាពគ្រួសារខ្មែរ។',
    },
    associatedProvinceIds: ['phnom-penh', 'takeo', 'prey-veng'],
    sourceIds: ['odc-cambodia'],
  },
  {
    id: 'cult-water-festival',
    title: { en: 'Bon Om Touk (Water & Moon Festival)', km: 'ព្រះរាជពិធីបុណ្យអុំទូក បណ្តែតប្រទីប និងសំពះព្រះខែ អកអំបុក' },
    category: 'festival',
    summary: {
      en: 'Celebrated every November on the full moon of Kadeuk, Bon Om Touk marks the seasonal reversal of the Tonle Sap River with traditional wooden longboat races, illuminated river floats (Bandet Pratip), and Ak Ambok flattened-rice offerings.',
      km: 'ប្រារព្ធឡើងរៀងរាល់ខែវិច្ឆិកាក្នុងថ្ងៃពេញបូណ៌មីខែកត្តិក ដើម្បីអបអរសាទរការហូរត្រឡប់នៃទឹកទន្លេសាប ដោយមានការប្រណាំងទូកង បណ្តែតប្រទីប សំពះព្រះខែ និងអកអំបុក។',
    },
    details: {
      en: 'Rooted in both hydraulic gratitude for fertile river silt and naval traditions depicted on the 12th-century bas-reliefs of the Bayon and Banteay Chhmar, crews from provinces across Cambodia race along the Chaktomuk riverfront and provincial rivers.',
      km: 'មានឫសគល់ពីការដឹងគុណទន្លេ និងប្រពៃណីទូកចម្បាំងសម័យអង្គរដែលឆ្លាក់នៅប្រាសាទបាយ័ន និងបន្ទាយឆ្មារ។',
    },
    associatedProvinceIds: ['phnom-penh', 'siem-reap', 'kampong-cham', 'kandal'],
    sourceIds: ['mrc-mekong', 'odc-cambodia'],
  },
  {
    id: 'cult-royal-ballet',
    title: { en: 'Royal Ballet of Cambodia (Robam Preah Reach Troap)', km: 'របាំព្រះរាជទ្រព្យ' },
    category: 'performing-arts',
    unescoInscribedYear: 2008,
    summary: {
      en: 'Inscribed as UNESCO Intangible Cultural Heritage (proclaimed 2003, inscribed 2008), Cambodia’s classical court dance embodies refined hand gestures (kbach), shimmering silk costumes, and narrative epics including the Reamker, accompanied by the Pinpeat orchestra.',
      km: 'បានចុះបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ UNESCO (២០០៨) របាំព្រះរាជទ្រព្យលេចធ្លោដោយក្បាច់ដៃដ៏ទន់ភ្លន់ សម្លៀកបំពាក់សូត្រដ៏ប្រណីត និងភ្លេងពិណពាទ្យ។',
    },
    details: {
      en: 'Classical roles include Neang (female), Neay Rong (male), Yeak (giant), and Sva (monkey). The iconic Robam Apsara draws directly from the celestial dancers carved across Angkor Wat and Bayon.',
      km: 'មានតួអង្គសំខាន់ៗដូចជា តួនាង តួនាយរោង តួយក្ស និងតួស្វា ហើយរបាំអប្សរាបានដកស្រង់លំនាំពីចម្លាក់ប្រាសាទអង្គរ។',
    },
    associatedProvinceIds: ['phnom-penh', 'siem-reap'],
    sourceIds: ['unesco-ich-kh', 'national-museum-kh'],
  },
  {
    id: 'cult-sbek-thom',
    title: { en: 'Sbek Thom (Khmer Large Shadow Theatre)', km: 'ល្ខោនស្រមោលស្បែកធំ' },
    category: 'performing-arts',
    unescoInscribedYear: 2008,
    summary: {
      en: 'Sacred nighttime shadow theatre using intricately perforated cowhide panels up to two meters tall illuminated by burning coconut-husk firelight, narrating episodes of the Khmer Reamker (Ramayana).',
      km: 'សិល្បៈល្ខោនស្រមោលបុរាណប្រើផ្ទាំងស្បែកគោឆ្លាក់ដ៏ធំប្រវែងរហូតដល់ ២ ម៉ែត្រ បញ្ចាំងភ្លើងសម្តែងរឿងរាមកេរ្តិ៍។',
    },
    details: {
      en: 'Inscribed by UNESCO in 2008, Sbek Thom survives through dedicated heritage troupes in Siem Reap (Wat Bo), Phnom Penh, and Battambang.',
      km: 'បានចុះបញ្ជីបេតិកភណ្ឌអរូបី UNESCO ឆ្នាំ ២០០៨ និងនៅតែរក្សាដោយក្រុមសិល្បៈនៅសៀមរាប ភ្នំពេញ និងបាត់ដំបង។',
    },
    associatedProvinceIds: ['siem-reap', 'phnom-penh', 'battambang'],
    sourceIds: ['unesco-ich-kh'],
  },
  {
    id: 'cult-lkhon-khol',
    title: { en: 'Lkhon Khol (Masked Dance-Drama)', km: 'ល្ខោនខោល' },
    category: 'performing-arts',
    unescoInscribedYear: 2018,
    summary: {
      en: 'Classical Cambodian masked dance-drama exclusively performing episodes of the Reamker to the rhythms of the Pinpeat ensemble and spoken narrators, with the community tradition of Wat Svay Andet inscribed by UNESCO in 2018.',
      km: 'សិល្បៈល្ខោនពាក់មុខខ្មែរដែលសម្តែងតែរឿងរាមកេរ្តិ៍អមដោយភ្លេងពិណពាទ្យ និងអ្នកពោល ដែលល្ខោនខោលវត្តស្វាយអណ្តែតបានចុះបញ្ជី UNESCO ឆ្នាំ ២០១៨។',
    },
    details: {
      en: 'Traditionally performed by male dancers wearing papier-mâché and gilded masks (especially the monkey army of Hanuman), Wat Svay Andet in Kandal Province has sustained the ritual performance for generations to pray for rainfall and community harmony.',
      km: 'សហគមន៍វត្តស្វាយអណ្តែត ខេត្តកណ្ដាល បានថែរក្សាប្រពៃណីល្ខោនខោលជាច្រើនជំនាន់ ដើម្បីបួងសួងសុំទឹកភ្លៀង និងសេចក្តីសុខ។',
    },
    associatedProvinceIds: ['kandal', 'phnom-penh'],
    sourceIds: ['unesco-ich-kh'],
  },
  {
    id: 'cult-pinpeat-chapei',
    title: { en: 'Pinpeat Orchestra & Chapei Dang Veng', km: 'វង់ភ្លេងពិណពាទ្យ និងចាប៉ីដងវែង' },
    category: 'music',
    unescoInscribedYear: 2016,
    summary: {
      en: 'Traditional Cambodian music spans the ceremonial Pinpeat percussion-and-wind orchestra (roneat xylophones, kong vung gong circles, skor thom drums, sralai oboe) and the intimate solo storytelling of the Chapei Dang Veng long-necked lute.',
      km: 'តន្ត្រីបុរាណខ្មែររួមមានវង់ភ្លេងពិណពាទ្យ (រនាត គងវង់ ស្គរធំ ស្រឡៃ) និងសិល្បៈចាប៉ីដងវែងដែលច្រៀងនិទានអប់រំសង្គម។',
    },
    details: {
      en: 'Chapei Dang Veng — inscribed by UNESCO in 2016 — blends virtuosic two-string lute playing with improvised poetic satire, moral proverbs, and Buddhist folklore.',
      km: 'ចាប៉ីដងវែងត្រូវបានចុះបញ្ជី UNESCO ក្នុងឆ្នាំ ២០១៦ ដោយបញ្ចូលសិល្បៈដេញចាប៉ី និងការច្រៀងកំណាព្យដោយបញ្ញា។',
    },
    associatedProvinceIds: ['phnom-penh', 'kandal', 'takeo'],
    sourceIds: ['unesco-ich-kh'],
  },
  {
    id: 'cult-krama-silk',
    title: { en: 'Krama & Golden Silk Weaving (Sampot Hol)', km: 'ក្រមា និងសិប្បកម្មតម្បាញសូត្រខ្មែរ (សំពត់ហូល)' },
    category: 'craft-textile',
    unescoInscribedYear: 2024,
    summary: {
      en: 'The checkered cotton or silk Krama (inscribed on UNESCO’s Representative List in December 2024) and intricate ikat-dyed Sampot Hol silk textiles embody centuries of Cambodian weaving artistry across Takeo, Kandal (Koh Dach), Prey Veng, and Siem Reap.',
      km: 'ក្រមាខ្មែរ (ចុះបញ្ជីបេតិកភណ្ឌអរូបី UNESCO ធ្នូ ២០២៤) និងតម្បាញសូត្រសំពត់ហូល បង្ហាញពីសិល្បៈតម្បាញដ៏វិចិត្រនៅខេត្តតាកែវ កណ្ដាល (កោះដាច់) និងព្រៃវែង។',
    },
    details: {
      en: 'Woven on traditional wooden floor looms using natural lac, indigo, and prohut bark dyes, the krama serves daily life from sun protection and infant hammocks to ceremonial scarves.',
      km: 'ត្បាញដោយកីឈើប្រពៃណី និងលាបពណ៌ធម្មជាតិ ក្រមាជាផ្នែកមួយមិនអាចខ្វះបាននៃជីវភាព និងអត្តសញ្ញាណវប្បធម៌ខ្មែរ។',
    },
    associatedProvinceIds: ['takeo', 'kandal', 'prey-veng', 'siem-reap'],
    sourceIds: ['unesco-ich-kh'],
  },
  {
    id: 'cult-khmer-script',
    title: { en: 'Khmer Script & Epigraphic Heritage', km: 'អក្សរសាស្ត្រខ្មែរ និងសិលាចារឹកបុរាណ' },
    category: 'language-literature',
    summary: {
      en: 'Descended from the South Indian Pallava script, the Khmer alphabet has been continuously written in Cambodia since at least 611 CE (Angkor Borei inscription K. 600), featuring 33 consonants, subscript coeng clusters, and dependent vowels.',
      km: 'វិវត្តពីអក្សរបល្លវៈ អក្សរខ្មែរមានកំណត់ត្រាសិលាចារឹកតាំងពីឆ្នាំ ៦១១ នៃគ.ស. (អង្គរបុរី) ដោយមានព្យញ្ជនៈ ៣៣ តួ ជើងព្យញ្ជនៈ និងស្រៈនិស្ស័យ។',
    },
    details: {
      en: 'Two primary calligraphic hands endure today: Aksar Chhrieng / Chhor for daily print and manuscripts, and Aksar Mul ("round script") reserved for sacred Buddhist palm-leaf sutras (sastra sleuk rith), temple dedications, and formal titles.',
      km: 'រចនាបថអក្សរខ្មែរសំខាន់ៗរួមមាន អក្សរជ្រៀង អក្សរឈរ និងអក្សរមូល ដែលប្រើសម្រាប់សាស្ត្រាស្លឹករឹត និងចំណងជើងផ្លូវការ។',
    },
    associatedProvinceIds: ['takeo', 'phnom-penh', 'siem-reap'],
    sourceIds: ['efeo-khmer-history', 'national-museum-kh'],
  },
  {
    id: 'cult-khmer-houses-cuisine',
    title: { en: 'Traditional Khmer Stilt Houses & Regional Cuisine', km: 'ផ្ទះបុរាណខ្មែរ និងម្ហូបអាហារតាមតំបន់' },
    category: 'cuisine',
    summary: {
      en: 'Elevated timber stilt houses (Phteah Rung Doel, Phteah Peth, Phteah Kantang) adapt naturally to Cambodia’s monsoon flood cycle, while regional culinary heritage spans Fish Amok, Nom Banh Chok, Kampot Pepper (PGI), Battambang bamboo rice (Kralan), and Kep crab.',
      km: 'ផ្ទះឈើខ្ពស់បុរាណខ្មែរសម្របតាមរដូវទឹកឡើង ខណៈម្ហូបអាហារខ្មែរល្បីល្បាញដោយអាម៉ុកត្រី នំបញ្ចុក ម្រេចកំពត ក្រឡានបាត់ដំបង និងក្តាមសេះកែប។',
    },
    details: {
      en: 'Regional culinary identities vary widely across provinces — from freshwater fish kroeung curries around Tonle Sap to coastal Kampot peppercorn sauces and upland bamboo-shoot dishes in Mondulkiri and Ratanakiri.',
      km: 'រសជាតិម្ហូបអាហារមានភាពសម្បូរបែបតាមតំបន់ ចាប់ពីម្ហូបត្រីទឹកសាបតំបន់ទន្លេសាប ដល់គ្រឿងសមុទ្រឆ្នេរកំពត-កែប និងម្ហូបប្រពៃណីតំបន់ខ្ពង់រាប។',
    },
    associatedProvinceIds: ['kampot', 'kep', 'battambang', 'siem-reap', 'kampong-chhnang'],
    sourceIds: ['odc-cambodia', 'fao-cambodia'],
  },
];

/**
 * Verified UNESCO Heritage Inventory for Cambodia
 * Strictly distinguishes Inscribed World Heritage Sites, Inscribed Intangible Cultural Heritage,
 * and Tentative List nominations.
 */
export const UNESCO_HERITAGE_ENTRIES: UnescoHeritageEntry[] = [
  // Inscribed World Heritage Sites (4 — verified; plus 2025 Cambodian Memorial Sites inscription check)
  {
    id: 'whc-angkor',
    name: { en: 'Angkor Archaeological Park', km: 'ឧទ្យានបុរាណវិទ្យាអង្គរ' },
    recognitionType: 'world-heritage',
    yearLabel: 'Inscribed 1992',
    referenceCode: 'WHC Ref. 668',
    provinceIds: ['siem-reap'],
    landmarkId: 'angkor-wat',
    significance: {
      en: 'Over 400 km² containing the capitals of the Khmer Empire from the 9th to 15th centuries, including Angkor Wat, Angkor Thom, Bayon, Ta Prohm, and Banteay Srei.',
      km: 'ផ្ទៃដីជាង ៤០០ គ.ម² រួមមានរាជធានីចក្រភពខ្មែរពីសតវត្សទី៩ ដល់ទី១៥ ដូចជា អង្គរវត្ត អង្គរធំ បាយ័ន តាព្រហ្ម និងបន្ទាយស្រី។',
    },
    sourceUrl: 'https://whc.unesco.org/en/list/668/',
  },
  {
    id: 'whc-preah-vihear',
    name: { en: 'Temple of Preah Vihear', km: 'ប្រាសាទព្រះវិហារ' },
    recognitionType: 'world-heritage',
    yearLabel: 'Inscribed 2008',
    referenceCode: 'WHC Ref. 1224',
    provinceIds: ['preah-vihear'],
    landmarkId: 'preah-vihear-temple',
    significance: {
      en: 'Dramatic 800-meter axial sanctuary dedicated to Shiva perched atop a 525-meter cliff of the Dângrêk Mountains.',
      km: 'ប្រាសាទភ្នំប្រវែង ៨០០ ម៉ែត្រលើកំពូលជួរភ្នំដងរែក ជាស្នាដៃស្ថាបត្យកម្មដ៏លេចធ្លោឧទ្ទិសដល់ព្រះសិវៈ។',
    },
    sourceUrl: 'https://whc.unesco.org/en/list/1224/',
  },
  {
    id: 'whc-sambor-prei-kuk',
    name: { en: 'Temple Zone of Sambor Prei Kuk (Ishanapura)', km: 'តំបន់ប្រាសាទសំបូរព្រៃគុក (ឦសានបុរៈ)' },
    recognitionType: 'world-heritage',
    yearLabel: 'Inscribed 2017',
    referenceCode: 'WHC Ref. 1532',
    provinceIds: ['kampong-thom'],
    landmarkId: 'sambor-prei-kuk',
    significance: {
      en: 'Capital of the Chenla polity (late 6th–7th c. CE) featuring more than 100 pre-Angkorian brick temples, including unique octagonal shrines.',
      km: 'រាជធានីសម័យចេនឡាមានប្រាសាទឥដ្ឋជាង ១០០ ប្រាសាទ រួមទាំងប្រាង្គប្រាំបីជ្រុងដ៏ពិសេស។',
    },
    sourceUrl: 'https://whc.unesco.org/en/list/1532/',
  },
  {
    id: 'whc-koh-ker',
    name: { en: 'Koh Ker: Ancient Lingapura / Chok Gargyar', km: 'រមណីយដ្ឋានប្រាសាទកោះកេរ' },
    recognitionType: 'world-heritage',
    yearLabel: 'Inscribed 2023',
    referenceCode: 'WHC Ref. 1667',
    provinceIds: ['preah-vihear'],
    landmarkId: 'koh-ker',
    significance: {
      en: '10th-century capital of Jayavarman IV (928–944 CE) renowned for the seven-tiered pyramid of Prasat Thom and monumental sculpture.',
      km: 'រាជធានីសតវត្សទី១០ នៃព្រះបាទជ័យវរ្ម័នទី៤ ដែលមានប្រាសាទប្រាង្គ ៧ ជាន់ដ៏អស្ចារ្យ។',
    },
    sourceUrl: 'https://whc.unesco.org/en/list/1667/',
  },
  {
    id: 'whc-cambodian-memorial-sites',
    name: {
      en: 'Cambodian Memorial Sites: From Centres of Repression to Places of Peace and Reflection',
      km: 'ទីតាំងចងចាំនៃកម្ពុជា៖ ពីមជ្ឈមណ្ឌលឧក្រិដ្ឋកម្ម ទៅជាទីកន្លែងផ្សះផ្សា និងសន្តិភាព',
    },
    recognitionType: 'world-heritage',
    yearLabel: 'Inscribed July 2025 (47th WHC)',
    referenceCode: 'WHC 2025',
    provinceIds: ['phnom-penh', 'kampong-chhnang', 'kampong-speu'],
    landmarkId: 'tuol-sleng-museum',
    significance: {
      en: 'Serial memorial property uniting the former M-13 prison, Tuol Sleng Genocide Museum (former S-21), and Choeung Ek Genocidal Center — inscribed under Criterion (vi) as spaces of historical truth, remembrance, peace education, and reconciliation.',
      km: 'បូជនីយដ្ឋានចងចាំប្រវត្តិសាស្ត្ររួមមានអតីតគុក M-13 សារមន្ទីរទួលស្លែង (S-21) និងមជ្ឈមណ្ឌលជើងឯក ដែលត្រូវបានចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO នៅថ្ងៃទី ១១ កក្កដា ២០២៥ ដើម្បីការចងចាំ ការអប់រំ និងសន្តិភាព។',
    },
    sourceUrl: 'https://whc.unesco.org/en/statesparties/kh',
  },

  // Inscribed Intangible Cultural Heritage (7)
  {
    id: 'ich-royal-ballet',
    name: { en: 'Royal Ballet of Cambodia', km: 'របាំព្រះរាជទ្រព្យ' },
    recognitionType: 'intangible-heritage',
    yearLabel: 'Inscribed 2008 (Proclaimed 2003)',
    provinceIds: ['phnom-penh', 'siem-reap'],
    significance: {
      en: 'Classical Cambodian court dance uniting sacred gesture, costume craftsmanship, and Pinpeat music.',
      km: 'របាំបុរាណព្រះរាជទ្រព្យដែលតំណាងឱ្យភាពទន់ភ្លន់ និងអរិយធម៌ដ៏ខ្ពស់របស់កម្ពុជា។',
    },
    sourceUrl: 'https://ich.unesco.org/en/RL/royal-ballet-of-cambodia-00060',
  },
  {
    id: 'ich-sbek-thom',
    name: { en: 'Sbek Thom, Khmer Shadow Theatre', km: 'ល្ខោនស្រមោលស្បែកធំ' },
    recognitionType: 'intangible-heritage',
    yearLabel: 'Inscribed 2008 (Proclaimed 2005)',
    provinceIds: ['siem-reap', 'phnom-penh'],
    significance: {
      en: 'Monumental leather shadow-puppet performance of the Reamker accompanied by Pinpeat orchestra.',
      km: 'សិល្បៈល្ខោនស្រមោលស្បែកគោឆ្លាក់ធំៗសម្តែងរឿងរាមកេរ្តិ៍។',
    },
    sourceUrl: 'https://ich.unesco.org/en/RL/sbek-thom-khmer-shadow-theatre-00108',
  },
  {
    id: 'ich-tugging-rituals',
    name: { en: 'Tugging Rituals and Games (Teanh Prot)', km: 'ល្បែងទាញព្រ័ត្រ' },
    recognitionType: 'intangible-heritage',
    yearLabel: 'Inscribed 2015 (Multinational)',
    provinceIds: ['phnom-penh', 'siem-reap'],
    significance: {
      en: 'Traditional community rice-farming tugging game practiced during Khmer New Year celebrations.',
      km: 'ល្បែងប្រជាប្រិយទាញព្រ័ត្រដែលប្រារព្ធក្នុងពិធីបុណ្យចូលឆ្នាំខ្មែរ។',
    },
    sourceUrl: 'https://ich.unesco.org/en/RL/tugging-rituals-and-games-01080',
  },
  {
    id: 'ich-chapei',
    name: { en: 'Chapei Dang Veng', km: 'ចាប៉ីដងវែង' },
    recognitionType: 'intangible-heritage',
    yearLabel: 'Inscribed 2016 (Urgent Safeguarding)',
    provinceIds: ['phnom-penh', 'kandal'],
    significance: {
      en: 'Two-stringed long-necked lute accompanying improvised Cambodian moral poetry and storytelling.',
      km: 'ឧបករណ៍តន្ត្រី និងសិល្បៈច្រៀងកំណាព្យនិទានអប់រំខ្មែរ។',
    },
    sourceUrl: 'https://ich.unesco.org/en/USL/chapei-dang-veng-01165',
  },
  {
    id: 'ich-lkhon-khol',
    name: { en: 'Lkhon Khol Wat Svay Andet', km: 'ល្ខោនខោលវត្តស្វាយអណ្តែត' },
    recognitionType: 'intangible-heritage',
    yearLabel: 'Inscribed 2018 (Urgent Safeguarding)',
    provinceIds: ['kandal'],
    significance: {
      en: 'Community masked dance-drama performing episodes of the Reamker in Kandal Province.',
      km: 'សិល្បៈល្ខោនពាក់មុខសម្តែងរឿងរាមកេរ្តិ៍នៃសហគមន៍វត្តស្វាយអណ្តែត ខេត្តកណ្ដាល។',
    },
    sourceUrl: 'https://ich.unesco.org/en/USL/lkhon-khol-wat-svay-andet-01374',
  },
  {
    id: 'ich-kun-lbokator',
    name: { en: 'Kun Lbokator, Traditional Martial Arts', km: 'គុនល្បុក្កតោ' },
    recognitionType: 'intangible-heritage',
    yearLabel: 'Inscribed 2022',
    provinceIds: ['phnom-penh', 'siem-reap'],
    significance: {
      en: 'Ancient Cambodian martial art encompassing philosophical discipline, self-defense forms, and cultural heritage dating back to Angkorian reliefs.',
      km: 'ក្បាច់គុនបុរាណខ្មែរដែលមានប្រវត្តិតាំងពីសម័យអង្គរ និងឆ្លាក់លើជញ្ជាំងប្រាសាទ។',
    },
    sourceUrl: 'https://ich.unesco.org/en/RL/kun-lbokator-traditional-martial-arts-in-cambodia-01868',
  },
  {
    id: 'ich-krama',
    name: { en: 'Cultural Practices & Expressions Linked to Krama', km: 'ប្រពៃណី និងការប្រើប្រាស់ក្រមាខ្មែរ' },
    recognitionType: 'intangible-heritage',
    yearLabel: 'Inscribed Dec 2024',
    provinceIds: ['takeo', 'kandal', 'prey-veng'],
    significance: {
      en: 'Traditional hand-woven checkered textile central to Cambodian craftsmanship, hospitality, and daily cultural life.',
      km: 'សិប្បកម្មតម្បាញ និងប្រពៃណីប្រើប្រាស់ក្រមាខ្មែរក្នុងជីវភាព និងពិធីវប្បធម៌។',
    },
    sourceUrl: 'https://ich.unesco.org/en/RL/cultural-practices-and-expressions-linked-to-krama-a-traditional-woven-textile-in-cambodia-02115',
  },

  // UNESCO World Heritage Tentative List (Clearly Distinguished — NOT Inscribed World Heritage!)
  {
    id: 'tent-banteay-chhmar',
    name: { en: 'Ensemble of Banteay Chhmar', km: 'ក្រុមប្រាសាទបន្ទាយឆ្មារ' },
    recognitionType: 'tentative-list',
    yearLabel: 'Tentative List (2020)',
    provinceIds: ['banteay-meanchey'],
    landmarkId: 'banteay-chhmar',
    significance: {
      en: 'Vast late-12th-century Bayon-style monastic complex renowned for multi-armed Avalokiteshvara bas-reliefs.',
      km: 'បរិវេណប្រាសាទសម័យបាយ័នដ៏ធំនៅខេត្តបន្ទាយមានជ័យ ល្បីល្បាញដោយចម្លាក់លោកេស្វរៈ។',
    },
    sourceUrl: 'https://whc.unesco.org/en/tentativelists/state=kh',
  },
  {
    id: 'tent-angkor-borei',
    name: { en: 'Site of Angkor Borei and Phnom Da', km: 'រមណីយដ្ឋានអង្គរបុរី និងភ្នំដា' },
    recognitionType: 'tentative-list',
    yearLabel: 'Tentative List (2020)',
    provinceIds: ['takeo'],
    landmarkId: 'angkor-borei',
    significance: {
      en: 'Pre-Angkorian Funan urban center, canal network, and 6th-century brick and laterite shrines.',
      km: 'មជ្ឈមណ្ឌលនគរហ្វូណនបុរាណ និងប្រាសាទភ្នំដានៅខេត្តតាកែវ។',
    },
    sourceUrl: 'https://whc.unesco.org/en/tentativelists/state=kh',
  },
  {
    id: 'tent-phnom-kulen',
    name: { en: 'Site of Kulen (Mahendraparvata)', km: 'រមណីយដ្ឋានភ្នំគូលែន' },
    recognitionType: 'tentative-list',
    yearLabel: 'Tentative List (2020)',
    provinceIds: ['siem-reap'],
    landmarkId: 'phnom-kulen',
    significance: {
      en: 'Sacred plateau birthplace of the Angkorian Empire (802 CE), riverbed lingas, and ancient quarries.',
      km: 'ខ្ពង់រាបពិសិដ្ឋកន្លែងប្រកាសឯករាជ្យអង្គរ (៨០២) និងស្ទឹងលិង្គ១០០០។',
    },
    sourceUrl: 'https://whc.unesco.org/en/tentativelists/state=kh',
  },
  {
    id: 'tent-beng-mealea',
    name: { en: 'Ancient Temple of Beng Mealea', km: 'ប្រាសាទបឹងមាលា' },
    recognitionType: 'tentative-list',
    yearLabel: 'Tentative List (2020)',
    provinceIds: ['siem-reap'],
    landmarkId: 'beng-mealea',
    significance: {
      en: 'Early 12th-century forested sandstone temple built in the same architectural era as Angkor Wat.',
      km: 'ប្រាសាទថ្មភក់សតវត្សទី១២ ក្នុងព្រៃធម្មជាតិ មានរចនាបថដូចអង្គរវត្ត។',
    },
    sourceUrl: 'https://whc.unesco.org/en/tentativelists/state=kh',
  },
  {
    id: 'tent-oudong',
    name: { en: 'Former Royal Capital of Oudong', km: 'អតីតរាជធានីឧត្តុង្គ' },
    recognitionType: 'tentative-list',
    yearLabel: 'Tentative List (2020)',
    provinceIds: ['kandal', 'kampong-speu'],
    landmarkId: 'oudong',
    significance: {
      en: 'Post-Angkorian royal capital (1618–1866) crowned by royal Buddhist stupas overlooking the central plains.',
      km: 'អតីតរាជធានីកម្ពុជា (១៦១៨–១៨៦៦) និងព្រះចេតិយរាជវង្សលើកំពូលភ្នំឧត្តុង្គ។',
    },
    sourceUrl: 'https://whc.unesco.org/en/tentativelists/state=kh',
  },
  {
    id: 'tent-preah-khan-kompong-svay',
    name: { en: 'Preah Khan of Kompong Svay (Bakan)', km: 'ប្រាសាទព្រះខ័នកំពង់ស្វាយ (បាកាន)' },
    recognitionType: 'tentative-list',
    yearLabel: 'Tentative List (2020)',
    provinceIds: ['preah-vihear'],
    landmarkId: 'preah-khan-kompong-svay',
    significance: {
      en: 'Largest single Angkorian temple enclosure (~5 km square) with historic iron-smelting and royal highway links.',
      km: 'បរិវេណប្រាសាទអង្គរដ៏ធំជាងគេ (ប្រហែល ៥ គ.ម ជ្រុង) នៅខេត្តព្រះវិហារ។',
    },
    sourceUrl: 'https://whc.unesco.org/en/tentativelists/state=kh',
  },
];
