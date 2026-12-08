import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_FRENCH_PROTECTORATE: DigitalBook = {
  id: 'book-french-protectorate',
  bookNumber: 'Book VI',
  collectionId: 'cambodian-history',
  depthLevel: 'deep-exploration',
  title: {
    en: 'The French Protectorate in Cambodia (1863–1953)',
    km: 'សម័យអាណាព្យាបាលបារាំងនៅកម្ពុជា (១៨៦៣–១៩៥៣)',
  },
  subtitle: {
    en: 'Colonial treaties, Phnom Penh’s urban birth, Angkor conservation and anastylosis, Buddhist scholarship, and the road to independence',
    km: 'សន្ធិសញ្ញាអាណាព្យាបាល ការអភិវឌ្ឍក្រុងភ្នំពេញ ការអភិរក្សអង្គរ វិជ្ជាពុទ្ធសាសនា និងផ្លូវឆ្ពោះទៅរកឯករាជ្យជាតិ',
  },
  introduction: {
    en: 'For ninety years (1863–1953), Cambodia existed as a French protectorate and constituent territory of French Indochina. Signed by King Norodom I in August 1863 to avert territorial partition by Siam and Vietnam, the protectorate preserved Cambodia’s monarchy and recovered northwestern provinces (Battambang, Siem Reap, and Sisophon) in 1907, while simultaneously subordinating Cambodian governance to colonial taxation, economic extraction, and French administrative control. Paradoxically, this period also witnessed the urban planning of modern Phnom Penh, the birth of scientific conservation at Angkor by the EFEO, the standardization of modern Khmer lexicography under Samdech Chuon Nath, and the rise of Cambodian nationalism culminating in independence on November 9, 1953.',
    km: 'អស់រយៈពេលកៅសិបឆ្នាំ (១៨៦៣–១៩៥៣) កម្ពុជាបានស្ថិតក្រោមរបបអាណាព្យាបាលបារាំង និងជាផ្នែកមួយនៃសហភាពឥណ្ឌូចិនបារាំង។ សន្ធិសញ្ញាខែសីហា ឆ្នាំ ១៨៦៣ ក្រោមព្រះបាទនរោត្តម បានរក្សារាជានិយម និងជួយទាមទារខេត្តភាគពាយ័ព្យ (បាត់ដំបង សៀមរាប និងសិរីសោភ័ណ) ត្រឡប់មកវិញនៅឆ្នាំ ១៩០៧ ប៉ុន្តែក្នុងពេលជាមួយគ្នាបានដាក់ការគ្រប់គ្រង និងពន្ធដារក្រោមអំណាចអាណានិគមបារាំង។ សម័យនេះក៏ជាពេលនៃការកសាងទីក្រុងភ្នំពេញទំនើប ការអភិរក្សអង្គរតាមបែបវិទ្យាសាស្ត្រដោយ EFEO ការចងក្រងវចនានុក្រមខ្មែរដោយសម្តេចព្រះសង្ឃរាជ ជួន ណាត និងការកកើតចលនាជាតិនិយមឈានទៅរកឯករាជ្យថ្ងៃ ៩ វិច្ឆិកា ១៩៥៣។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'national-museum-of-cambodia' },
  coverAccent: '#4b5563',
  periodIds: ['modern-cambodia'],
  relatedProvinceIds: ['phnom-penh', 'siem-reap', 'battambang', 'kampot'],
  relatedLandmarkIds: ['royal-palace', 'national-museum-of-cambodia', 'banteay-srei', 'bokor-mountain'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['chandler-vickery-history', 'efeo-khmer-history', 'persee-befeo', 'national-museum-kh'],
  chapters: [
    {
      id: 'protectorate-administration-urbanism',
      number: 1,
      title: {
        en: 'The 1863 Treaty, Colonial Administration, and Modern Phnom Penh',
        km: 'សន្ធិសញ្ញាឆ្នាំ ១៨៦៣ រដ្ឋបាលអាណានិគម និងក្រុងភ្នំពេញទំនើប',
      },
      subtitle: {
        en: 'From King Norodom’s treaty to the 1884 Convention, rubber plantations, railways, and urban transformation',
        km: 'ពីសន្ធិសញ្ញាព្រះបាទនរោត្តម ដល់អនុសញ្ញាឆ្នាំ ១៨៨៤ ចម្ការកៅស៊ូ ផ្លូវដែក និងនគរូបនីយកម្ម',
      },
      quickOverview: {
        en: 'After signing the 1863 Protectorate Treaty, King Norodom moved the royal court from Oudong to Phnom Penh in 1866. France tightened direct control through the 1884 Convention—sparking a nationwide two-year rebellion—before expanding roads, railways, and export agriculture.',
        km: 'ក្រោយចុះសន្ធិសញ្ញាអាណាព្យាបាលឆ្នាំ ១៨៦៣ ព្រះបាទនរោត្តមបានផ្លាស់រាជធានីពីឧត្តុង្គមកភ្នំពេញនៅឆ្នាំ ១៨៦៦។ បារាំងបានរឹតបន្តឹងអំណាចតាមរយៈអនុសញ្ញាឆ្នាំ ១៨៨៤ ដែលបង្កឱ្យមានការបះបោរទូទាំងប្រទេស មុននឹងពង្រីកផ្លូវថ្នល់ ផ្លូវដែក និងសេដ្ឋកិច្ចនាំចេញ។',
      },
      mapFocus: {
        label: { en: 'Royal Palace & Historic Phnom Penh', km: 'ព្រះបរមរាជវាំង និងទីក្រុងភ្នំពេញប្រវត្តិសាស្ត្រ' },
        coordinates: [104.931, 11.563],
        zoom: 13.5,
        provinceId: 'phnom-penh',
        landmarkId: 'royal-palace',
      },
      sourceIds: ['chandler-vickery-history', 'national-museum-kh'],
      relatedFigureIds: ['norodom-i', 'sisowath'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1863-protectorate', 'evt-1866-phnom-penh-capital', 'evt-1907-northwest-return'],
      sections: [
        {
          id: 'treaty-and-resistance',
          heading: {
            en: 'Protectorate Politics, Resistance, and the 1907 Border Treaty',
            km: 'នយោបាយអាណាព្យាបាល ការតស៊ូ និងសន្ធិសញ្ញាព្រំដែនឆ្នាំ ១៩០៧',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['chandler-vickery-history'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['royal-palace', 'wat-phnom'],
          relatedProvinceIds: ['phnom-penh', 'battambang', 'siem-reap'],
          paragraphs: [
            {
              en: 'On August 11, 1863, King Norodom I signed a Treaty of Friendship, Commerce, and Protection with French naval officers at Oudong, seeking a counterweight to Siamese and Vietnamese intervention. In 1866, Norodom relocated the capital permanently to Phnom Penh, commissioning the Royal Palace complex facing the Mekong-Tonle Sap confluence. When Governor Charles Thomson forced the 1884 Convention upon the court to establish direct French administrative and fiscal rule, provincial governors and villagers—including Prince Si Votha—mounted a widespread two-year armed insurgency (1885–1886) that compelled France to slow its direct intervention while keeping ultimate authority in the hands of the Résident Supérieur.',
              km: 'នៅថ្ងៃទី ១១ ខែសីហា ឆ្នាំ ១៨៦៣ ព្រះបាទនរោត្តមទី១ បានចុះសន្ធិសញ្ញាមិត្តភាព ពាណិជ្ជកម្ម និងអាណាព្យាបាលជាមួយបារាំងនៅឧត្តុង្គ ដើម្បីទប់ទល់នឹងការជ្រៀតជ្រែកពីសៀម និងវៀតណាម។ នៅឆ្នាំ ១៨៦៦ ព្រះអង្គបានផ្លាស់រាជធានីជាអចិន្ត្រៃយ៍មកភ្នំពេញ និងកសាងព្រះបរមរាជវាំង។ នៅពេលអគ្គទេសាភិបាលបារាំងបង្ខំឱ្យចុះអនុសញ្ញាឆ្នាំ ១៨៨៤ ដើម្បីកាន់កាប់រដ្ឋបាលផ្ទាល់ មន្ត្រីខេត្ត និងប្រជារាស្ត្រខ្មែរបានងើបបះបោរប្រឆាំងយ៉ាងខ្លាំងក្លា (១៨៨៥–១៨៨៦)។',
            },
            {
              en: 'A major diplomatic turning point arrived in 1907, when the Franco-Siamese Treaty returned the northwestern provinces of Battambang, Siem Reap (including Angkor), and Sisophon to Cambodia. Under French administration, urban engineers drained marshlands to lay out tree-lined boulevards, colonial civic quarters, and landmarks such as the National Museum (opened 1920, designed by George Groslier in Neo-Khmer style) and Art Deco Central Market (Psar Thmei, 1937). Infrastructure expanded—including National Highways, the Phnom Penh–Battambang–Poipet railway (1930s), and large rubber plantations on Kampong Cham’s red soils—though colonial investment prioritized export extraction and left rural education and healthcare severely underfunded.',
              km: 'ចំណុចរបត់ការទូតដ៏សំខាន់មួយបានកើតឡើងនៅឆ្នាំ ១៩០៧ នៅពេលសន្ធិសញ្ញាបារាំង-សៀមបានប្រគល់ខេត្តភាគពាយ័ព្យគឺ បាត់ដំបង សៀមរាប (រួមទាំងអង្គរ) និងសិរីសោភ័ណ មកឱ្យកម្ពុជាវិញ។ ក្រោមរដ្ឋបាលបារាំង ភ្នំពេញត្រូវបានរៀបចំផ្លូវធំៗ សារមន្ទីរជាតិ (១៩២០ រចនាដោយ ហ្សក ក្រូស្លីយេ តាមរចនាបថខ្មែរ) និងផ្សារធំថ្មី (១៩៣៧) ព្រមទាំងផ្លូវដែកភ្នំពេញ-បាត់ដំបង-ប៉ោយប៉ែត និងចម្ការកៅស៊ូធំៗនៅកំពង់ចាម ទោះបីជាប្រព័ន្ធពន្ធដារធ្ងន់ធ្ងរ និងការវិនិយោគផ្នែកអប់រំជនបទនៅមានកម្រិតទាបក៏ដោយ។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Phnom Penh became the permanent royal capital in 1866; the 1907 Franco-Siamese Treaty restored Siem Reap and Battambang to Cambodia.',
          km: 'ភ្នំពេញក្លាយជារាជធានីអចិន្ត្រៃយ៍នៅឆ្នាំ ១៨៦៦ ហើយសន្ធិសញ្ញាឆ្នាំ ១៩០៧ បានប្រគល់សៀមរាប និងបាត់ដំបងមកកម្ពុជាវិញ។',
        },
      ],
    },
    {
      id: 'efeo-angkor-conservation-and-independence',
      number: 2,
      title: {
        en: 'Archaeology at Angkor, Khmer Cultural Revival, and the Path to 1953',
        km: 'បុរាណវិទ្យាអង្គរ ការស្តារវប្បធម៌ខ្មែរ និងផ្លូវឆ្ពោះទៅរកឯករាជ្យឆ្នាំ ១៩៥៣',
      },
      subtitle: {
        en: 'EFEO, Henri Marchal’s anastylosis at Banteay Srei, Samdech Chuon Nath, the 1942 Umbrella War, and the Royal Crusade',
        km: 'EFEO បច្ចេកទេសអាណាស្ទីឡូសនៅបន្ទាយស្រី សម្តេច ជួន ណាត សង្គ្រាមឆត្រឆ្នាំ ១៩៤២ និងព្រះរាជបូជនីយកិច្ចទាមទារឯករាជ្យ',
      },
      quickOverview: {
        en: 'From 1907 onward, the EFEO and Conservation d’Angkor mapped and restored Cambodia’s ancient monuments—pioneering anastylosis at Banteay Srei (1931–1936)—while Cambodian Buddhist scholars led by Samdech Chuon Nath standardized Khmer lexicography and sparked modern national consciousness.',
        km: 'ចាប់ពីឆ្នាំ ១៩០៧ EFEO និងអភិរក្សដ្ឋានអង្គរបានសិក្សានិងជួសជុលប្រាសាទបុរាណ ដោយប្រើបច្ចេកទេសអាណាស្ទីឡូសនៅបន្ទាយស្រី (១៩៣១–១៩៣៦) ខណៈអ្នកប្រាជ្ញពុទ្ធសាសនាខ្មែរដឹកនាំដោយសម្តេច ជួន ណាត បានចងក្រងវចនានុក្រមខ្មែរ និងបណ្តុះស្មារតីជាតិ។',
      },
      sourceIds: ['efeo-khmer-history', 'persee-befeo', 'chandler-vickery-history'],
      relatedFigureIds: ['henri-marchal', 'chuon-nath', 'krom-ngoy', 'norodom-sihanouk'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1931-banteay-srei-anastylosis', 'evt-1942-umbrella-war', 'evt-1953-independence'],
      sections: [
        {
          id: 'anastylosis-and-scholarship',
          heading: {
            en: 'Conservation d’Angkor, Anastylosis, and the Buddhist Institute',
            km: 'អភិរក្សដ្ឋានអង្គរ អាណាស្ទីឡូស និងវិទ្យាស្ថានពុទ្ធសាសនបណ្ឌិត្យ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['efeo-khmer-history', 'persee-befeo'],
          glossaryTermIds: ['sandstone'],
          relatedLandmarkIds: ['banteay-srei', 'angkor-wat', 'bayon'],
          relatedProvinceIds: ['siem-reap', 'phnom-penh'],
          paragraphs: [
            {
              en: 'Following the 1907 return of Siem Reap, the École française d’Extrême-Orient (EFEO) established the Conservation d’Angkor to clear jungle overgrowth, catalog inscriptions, and stabilize endangered monuments alongside hundreds of skilled Cambodian stoneworkers. After studying Dutch archaeological restoration in Java in 1930, Chief Conservator Henri Marchal introduced the scientific technique of anastylosis—carefully numbering, dismantling, reinforcing the foundations, and reassembling collapsed masonry block by block—applying it triumphantly at Banteay Srei (1931–1936) and establishing the international conservation benchmark still respected today.',
              km: 'បន្ទាប់ពីខេត្តសៀមរាបត្រូវបានប្រគល់មកវិញនៅឆ្នាំ ១៩០៧ សាលាបារាំងចុងបូព៌ា (EFEO) បានបង្កើតអភិរក្សដ្ឋានអង្គរ ដើម្បីសម្អាតព្រៃ កត់ត្រាសិលាចារឹក និងជួសជុលប្រាសាទរួមជាមួយជាងថ្មខ្មែររាប់រយនាក់។ ក្រោយទៅសិក្សាបច្ចេកទេសជួសជុលនៅកោះជ្វាឆ្នាំ ១៩៣០ លោក ហង់រី ម៉ាស្ហាល់ (Henri Marchal) បានណែនាំវិធីសាស្ត្រ «អាណាស្ទីឡូស» (រុះរើ ចុះលេខ ពង្រឹងគ្រឹះ និងផ្គុំថ្មដើមឡើងវិញ) ដោយអនុវត្តដោយជោគជ័យជាលើកដំបូងនៅប្រាសាទបន្ទាយស្រី (១៩៣១–១៩៣៦)។',
            },
            {
              en: 'Equally transformative was the intellectual revival led by Cambodian scholars and monks. Founded in 1930, the Buddhist Institute in Phnom Penh fostered Khmer printing, Pali studies, and the monumental Khmer Dictionary compiled under Supreme Patriarch Samdech Chuon Nath (1883–1969), which standardized modern Khmer spelling and vocabulary. Meanwhile, poet-philosopher Krom Ngoy (1865–1936) sang didactic verses urging Cambodians to cherish education, self-reliance, and language. In July 1942, after colonial authorities arrested nationalist monk Achar Hem Chieu, over a thousand monks and laypeople marched in Phnom Penh in the "Umbrella War"—a watershed moment for Cambodian independence. Following World War II, constitutional reforms, and King Norodom Sihanouk’s diplomatic "Royal Crusade for Independence," France formally transferred full sovereignty on November 9, 1953.',
              km: 'ដូចគ្នានេះដែរ ការស្តារបញ្ញាញាណជាតិដែលដឹកនាំដោយព្រះសង្ឃ និងអ្នកប្រាជ្ញខ្មែរមានសារៈសំខាន់ក្រៃលែង។ វិទ្យាស្ថានពុទ្ធសាសនបណ្ឌិត្យ (បង្កើតឆ្នាំ ១៩៣០) បានជំរុញការបោះពុម្ពសៀវភៅខ្មែរ និងការចងក្រងវចនានុក្រមខ្មែរដ៏អស្ចារ្យដឹកនាំដោយសម្តេចព្រះសង្ឃរាជ ជួន ណាត (១៨៨៣–១៩៦៩)។ ទន្ទឹមនឹងនោះ កវី ក្រមង៉ុយ (១៨៦៥–១៩៣៦) បានច្រៀងកំណាព្យអប់រំប្រជារាស្ត្រឱ្យស្រឡាញ់ការសិក្សា និងភាពម្ចាស់ការ។ នៅខែកក្កដា ឆ្នាំ ១៩៤២ បាតុកម្ម «សង្គ្រាមឆត្រ» របស់ព្រះសង្ឃ និងពលរដ្ឋជាងមួយពាន់អង្គ/នាក់ ក្រោយការចាប់ខ្លួនអាចារ្យ ហែម ចៀវ បានបើកទំព័រចលនាទាមទារឯករាជ្យ ហើយតាមរយៈព្រះរាជបូជនីយកិច្ចរបស់ព្រះបាទនរោត្តម សីហនុ កម្ពុជាបានទទួលឯករាជ្យពេញលេញនៅថ្ងៃទី ៩ ខែវិច្ឆិកា ឆ្នាំ ១៩៥៣។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Henri Marchal pioneered scientific anastylosis at Banteay Srei (1931–1936).',
          km: 'ហង់រី ម៉ាស្ហាល់ បានត្រួសត្រាយបច្ចេកទេសជួសជុលអាណាស្ទីឡូសនៅប្រាសាទបន្ទាយស្រី (១៩៣១–១៩៣៦)។',
        },
        {
          en: 'Samdech Chuon Nath’s Khmer Dictionary standardized modern written Khmer, and Cambodia achieved full independence on November 9, 1953.',
          km: 'វចនានុក្រមខ្មែររបស់សម្តេច ជួន ណាត បានកំណត់ស្តង់ដារភាសាខ្មែរទំនើប ហើយកម្ពុជាទទួលឯករាជ្យពេញលេញនៅថ្ងៃ ៩ វិច្ឆិកា ១៩៥៣។',
        },
      ],
    },
  ],
};
