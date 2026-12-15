import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_PROVINCIAL_HISTORIES: DigitalBook = {
  id: 'book-provincial-histories',
  bookNumber: 'Regional Atlas Book',
  collectionId: 'provincial-histories',
  depthLevel: 'deep-exploration',
  title: {
    en: 'The 25 Provinces & Capital of Cambodia: Regional Histories & Identities',
    km: 'ប្រវត្តិ និងអត្តសញ្ញាណនៃ ២៥ រាជធានី-ខេត្តរបស់កម្ពុជា',
  },
  subtitle: {
    en: 'Comprehensive regional chapters covering all 24 provinces and Phnom Penh across the Central Plains, Tonle Sap Basin, Coastal Zone, and Plateau-Mountain Highlands',
    km: 'ជំពូកសិក្សាតាមភូមិភាគទាំងបួនគ្របដណ្តប់ទាំង ២៤ ខេត្ត និងរាជធានីភ្នំពេញ៖ វាលទំនាបកណ្តាល អាងទន្លេសាប តំបន់ឆ្នេរ និងខ្ពង់រាប-ភ្នំ',
  },
  introduction: {
    en: 'Cambodia is administratively organized into 25 provincial-level divisions—Phnom Penh Capital (រាជធានីភ្នំពេញ) and 24 provinces—comprising 210 districts, municipalities, and khans after the creation of Kampong Soam Municipality in August 2024. Organized across Cambodia’s four official geographic zones (Central Plains, Tonle Sap Basin, Coastal Zone, and Plateau-Mountain Highlands), this regional volume brings together the historical roots, etymologies, hydrology, heritage monuments, and living local economies of all 25 divisions.',
    km: 'ព្រះរាជាណាចក្រកម្ពុជាត្រូវបានបែងចែករដ្ឋបាលជា ២៥ រាជធានី-ខេត្ត (រាជធានីភ្នំពេញ និង ២៤ ខេត្ត) រួមមាន ២១០ ក្រុង ស្រុក និងខណ្ឌ ក្រោយការបង្កើតក្រុងកំពង់សោមនៅខែសីហា ឆ្នាំ ២០២៤។ រៀបចំតាមតំបន់ភូមិសាស្ត្រផ្លូវការទាំងបួន (វាលទំនាបកណ្តាល តំបន់ទន្លេសាប តំបន់ឆ្នេរ និងតំបន់ខ្ពង់រាប-ភ្នំ) សៀវភៅនេះប្រមូលផ្តុំប្រវត្តិសាស្ត្រ និរុត្តិសាស្ត្រ ភូមិសាស្ត្រ ប្រាសាទបុរាណ និងសេដ្ឋកិច្ចរបស់រាជធានី-ខេត្តទាំង ២៥។',
  },
  coverPhotoEntity: { scope: 'provinces', entityId: 'phnom-penh' },
  coverAccent: '#234c43',
  periodIds: ['prehistoric-funan', 'chenla', 'classical-angkor', 'post-angkor', 'modern-cambodia'],
  relatedProvinceIds: [
    'phnom-penh', 'kandal', 'takeo', 'prey-veng', 'svay-rieng', 'kampong-cham', 'tboung-khmum',
    'siem-reap', 'battambang', 'banteay-meanchey', 'kampong-thom', 'kampong-chhnang', 'pursat', 'pailin', 'oddar-meanchey',
    'kampot', 'kep', 'preah-sihanouk', 'koh-kong',
    'kampong-speu', 'preah-vihear', 'stung-treng', 'kratie', 'mondulkiri', 'ratanakiri',
  ],
  relatedLandmarkIds: ['royal-palace', 'angkor-wat', 'phnom-da', 'sambor-prei-kuk', 'preah-vihear-temple', 'koh-ker', 'bokor-mountain'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['nis-cips-2024', 'ncdd-gazetteer-2023', 'ncdd-kampong-soam', 'odc-cambodia', 'efeo-khmer-history'],
  chapters: [
    {
      id: 'region-central-plains',
      number: 1,
      title: {
        en: 'The Central Mekong Plains: Phnom Penh, Kandal, Takeo, Prey Veng, Svay Rieng, Kampong Cham & Tboung Khmum',
        km: 'តំបន់វាលទំនាបកណ្តាល៖ ភ្នំពេញ កណ្តាល តាកែវ ព្រៃវែង ស្វាយរៀង កំពង់ចាម និងត្បូងឃ្មុំ',
      },
      subtitle: {
        en: 'Cradle of Funan, post-Angkor river capitals, red-soil circular earthworks, and Cambodia’s demographic heartland',
        km: 'លំនៅដើមនៃហ្វូណន រាជធានីតាមដងទន្លេក្រោយអង្គរ ភូមិមូលដីក្រហម និងមជ្ឈមណ្ឌលប្រជាសាស្ត្រកម្ពុជា',
      },
      quickOverview: {
        en: 'Home to nearly half of Cambodia’s population, the Central Plains unite Phnom Penh’s four-river confluence, Kandal’s Oudong and silk islands, Takeo’s Funan cradle (Angkor Borei & Phnom Da), Prey Veng’s Iron Age Prohear and Ba Phnom, Svay Rieng’s eastern paddies, Kampong Cham’s Mekong crossroads, and Tboung Khmum (ត្បូងឃ្មុំ), established in December 2013.',
        km: 'តំបន់វាលទំនាបកណ្តាលប្រមូលផ្តុំប្រជាជនជិតពាក់កណ្តាលប្រទេស រួមមានភ្នំពេញ កណ្តាល (ឧត្តុង្គ) តាកែវ (អង្គរបុរី-ភ្នំដា) ព្រៃវែង (ប្រហ៊ា-បាភ្នំ) ស្វាយរៀង កំពង់ចាម និងខេត្តត្បូងឃ្មុំ (បង្កើតនៅខែធ្នូ ឆ្នាំ ២០១៣)។',
      },
      mapFocus: {
        label: { en: 'Central Mekong Plains & Chaktomuk', km: 'វាលទំនាបកណ្តាល និងចតុមុខ' },
        coordinates: [105.12, 11.58],
        zoom: 8.2,
        provinceId: 'phnom-penh',
      },
      sourceIds: ['nis-cips-2024', 'ncdd-gazetteer-2023', 'lomap-angkor-borei'],
      relatedFigureIds: ['ponhea-yat', 'norodom-i', 'vann-molyvann'],
      relatedInscriptionIds: ['k-600'],
      relatedEventIds: ['evt-1866-phnom-penh-capital'],
      sections: [
        {
          id: 'plains-seven-provinces',
          heading: {
            en: 'Seven Divisions Shaped by the Mekong and Bassac Floodplains',
            km: 'រាជធានី-ខេត្តទាំងប្រាំពីរលើអាងទន្លេមេគង្គ និងទន្លេបាសាក់',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['nis-cips-2024', 'ncdd-gazetteer-2023'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['royal-palace', 'oudong', 'phnom-da', 'phnom-chisor'],
          relatedProvinceIds: ['phnom-penh', 'kandal', 'takeo', 'prey-veng', 'svay-rieng', 'kampong-cham', 'tboung-khmum'],
          paragraphs: [
            {
              en: 'Phnom Penh Capital (រាជធានីភ្នំពេញ, 14 khans, ~2.35M residents in CIPS 2024) sits at Chaktomuk where the Upper Mekong, Tonle Sap, Lower Mekong, and Bassac rivers meet; permanently chosen as royal capital in 1866, it anchors Cambodia’s governance, universities, National Museum, and New Khmer Architecture. Surrounding the capital completely is Kandal Province (ខេត្តកណ្ដាល—note official U+178A spelling), encompassing the former royal capital of Oudong, the silk-weaving island of Koh Dach, and Wat Svay Andet’s UNESCO-listed Lkhon Khol tradition. Southward lies Takeo Province (ខេត្តតាកែវ), celebrated as the "cradle of Cambodian civilization" for Angkor Borei, Phnom Da, 11th-century Phnom Chisor, and Ta Prohm of Tonle Bati, as well as master silk-hol weavers.',
              km: 'រាជធានីភ្នំពេញ (១៤ ខណ្ឌ ប្រជាជនប្រមាណ ២,៣៥ លាននាក់ឆ្នាំ ២០២៤) ស្ថិតនៅចតុមុខ និងជារាជធានីអចិន្ត្រៃយ៍តាំងពីឆ្នាំ ១៨៦៦។ ព័ទ្ធជុំវិញភ្នំពេញគឺខេត្តកណ្ដាល ដែលមានភ្នំឧត្តុង្គ កោះដាច់ត្បាញសូត្រ និងល្ខោនខោលវត្តស្វាយអណ្តែត។ ភាគខាងត្បូងគឺខេត្តតាកែវ ជាលំនៅដើមនៃអរិយធម៌ខ្មែរមានអង្គរបុរី ភ្នំដា ភ្នំជីសូរ និងទន្លេបាទី។',
            },
            {
              en: 'East of the Mekong stretch Prey Veng (ខេត្តព្រៃវែង—site of the rich Iron Age cemetery at Prohear and sacred Ba Phnom, historically associated with early Vyadhapura) and Svay Rieng (ខេត្តស្វាយរៀង, Cambodia’s eastern rice bowl and Bavet international trade corridor). Northward along the Mekong lies Kampong Cham (ខេត្តកំពង់ចាម—home to the 11th-century Nokor Bachey sandstone temple, Han Chey hilltop shrines, and historic Kizuna Bridge), from whose eastern districts Tboung Khmum Province (ខេត្តត្បូងឃ្មុំ) was created by Royal Decree on December 31, 2013—uniting prehistoric Memot/Krek circular earthworks, volcanic red-soil rubber and pepper plantations, and historic Mekong riverfront communities at Suong.',
              km: 'ខាងកើតទន្លេមេគង្គគឺខេត្តព្រៃវែង (មានស្ថានីយយុគដែកប្រហ៊ា និងបាភ្នំ) និងខេត្តស្វាយរៀង (ជង្រុកស្រូវ និងច្រកពាណិជ្ជកម្មបាវិត)។ ខាងជើងតាមទន្លេមេគង្គគឺខេត្តកំពង់ចាម (មានប្រាសាទនគរបាជ័យ ភ្នំហាន់ជ័យ និងស្ពានគីហ្សូណា) និងខេត្តត្បូងឃ្មុំ (បង្កើតឡើងនៅថ្ងៃ ៣១ ធ្នូ ២០១៣) ដែលល្បីដោយភូមិមូលបុរាណមេមត់-ក្រែក និងចម្ការកៅស៊ូ-ម្រេចដីក្រហម។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Tboung Khmum (ត្បូងឃ្មុំ) became Cambodia’s 25th provincial-level division on December 31, 2013.',
          km: 'ខេត្តត្បូងឃ្មុំត្រូវបានបង្កើតជាខេត្តទី ២៥ នៅថ្ងៃទី ៣១ ខែធ្នូ ឆ្នាំ ២០១៣។',
        },
      ],
    },
    {
      id: 'region-tonle-sap-basin',
      number: 2,
      title: {
        en: 'The Tonle Sap Basin: Siem Reap, Battambang, Banteay Meanchey, Kampong Thom, Kampong Chhnang, Pursat, Pailin & Oddar Meanchey',
        km: 'តំបន់បឹងទន្លេសាប៖ សៀមរាប បាត់ដំបង បន្ទាយមានជ័យ កំពង់ធំ កំពង់ឆ្នាំង ពោធិ៍សាត់ ប៉ៃលិន និងឧត្តរមានជ័យ',
      },
      subtitle: {
        en: 'Imperial Angkor, Cambodia’s rice bowl, Chenla’s Isanapura, traditional pottery, and northwestern heritage frontiers',
        km: 'មហានគរអង្គរ ជង្រុកស្រូវកម្ពុជា អតីតឦសានបុរៈ ភូមិកុលាលភាជន៍ និងបេតិកភណ្ឌភាគពាយ័ព្យ',
      },
      quickOverview: {
        en: 'Encircling Southeast Asia’s largest freshwater lake, these eight provinces hold the heart of ancient and agrarian Cambodia: Siem Reap (Angkor), Kampong Thom (Sambor Prei Kuk), Battambang (Laang Spean, Ek Phnom, Banan & colonial heritage), Banteay Meanchey (Banteay Chhmar), Kampong Chhnang (pottery & Longvek corridor), Pursat (floating villages & Cardamom foothills), Pailin (gemstone highlands), and Oddar Meanchey (Dângrêk temples).',
        km: 'ព័ទ្ធជុំវិញបឹងទន្លេសាប ខេត្តទាំងប្រាំបីនេះជាបេះដូងប្រវត្តិសាស្ត្រ និងកសិកម្មកម្ពុជា៖ សៀមរាប កំពង់ធំ បាត់ដំបង បន្ទាយមានជ័យ កំពង់ឆ្នាំង ពោធិ៍សាត់ ប៉ៃលិន និងឧត្តរមានជ័យ។',
      },
      mapFocus: {
        label: { en: 'Tonle Sap Basin Provinces', km: 'តំបន់ខេត្តជុំវិញបឹងទន្លេសាប' },
        coordinates: [103.85, 13.36],
        zoom: 7.8,
        provinceId: 'siem-reap',
      },
      sourceIds: ['nis-cips-2024', 'unesco-angkor', 'unesco-sambor', 'fcpm-laang-spean'],
      relatedFigureIds: ['jayavarman-ii', 'suryavarman-ii', 'jayavarman-vii', 'isanavarman-i'],
      relatedInscriptionIds: ['k-273', 'k-908', 'k-149'],
      relatedEventIds: ['evt-1907-northwest-return'],
      sections: [
        {
          id: 'tonle-sap-eight-provinces',
          heading: {
            en: 'Eight Provinces of Rice, Stone, Clay, and Living Waters',
            km: 'ខេត្តទាំងប្រាំបីនៃស្រូវ ថ្មប្រាសាទ កុលាលភាជន៍ និងបឹងទឹកសាប',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['nis-cips-2024', 'unesco-angkor', 'unesco-sambor'],
          glossaryTermIds: ['baray', 'prasat'],
          relatedLandmarkIds: ['angkor-wat', 'sambor-prei-kuk', 'banteay-chhmar', 'phnom-sampeau'],
          relatedProvinceIds: ['siem-reap', 'battambang', 'banteay-meanchey', 'kampong-thom', 'kampong-chhnang', 'pursat', 'pailin', 'oddar-meanchey'],
          paragraphs: [
            {
              en: 'Siem Reap (ខេត្តសៀមរាប) preserves the 401 km² Angkor World Heritage Park, sacred Phnom Kulen, Roluos, and Beng Mealea alongside stilted lake villages like Kampong Phluk. Eastward, Kampong Thom (ខេត្តកំពង់ធំ) guards 7th-century Sambor Prei Kuk (UNESCO 2017), sacred Phnom Santuk, and parts of Prey Lang forest. Along the western plains stretches Battambang (ខេត្តបាត់ដំបង)—Cambodia’s historic rice bowl, artistic capital, site of 71,000-year-old Laang Spean, 11th-century Wat Ek Phnom and Phnom Banan, and one of Southeast Asia’s best-preserved colonial riverfronts along the Sangkae River.',
              km: 'ខេត្តសៀមរាបរក្សាឧទ្យានអង្គរ ៤០១ គ.ម.² ភ្នំគូលែន រលួស និងបឹងមាលា។ ខេត្តកំពង់ធំមានសំបូរព្រៃគុក (UNESCO ២០១៧) និងភ្នំសន្ទុក។ ខេត្តបាត់ដំបងជាជង្រុកស្រូវ មជ្ឈមណ្ឌលសិល្បៈ និងមានល្អាងស្ពាន ប្រាសាទឯកភ្នំ ភ្នំបាណន់ និងស្ថាបត្យកម្មបេតិកភណ្ឌតាមដងស្ទឹងសង្កែ។',
            },
            {
              en: 'To the northwest, Banteay Meanchey (ខេត្តបន្ទាយមានជ័យ) hosts Jayavarman VII’s colossal Banteay Chhmar complex, Iron Age Phum Snay, and the Poipet gateway; Oddar Meanchey (ខេត្តឧត្តរមានជ័យ) climbs the forested Dângrêk escarpment with border temples Ta Moan Thom and Ta Krabey; and Pailin (ខេត្តប៉ៃលិន) rises into Cardamom foothills historically famed for sapphires and rubies. Along the southern shore of the lake lie Pursat (ខេត្តពោធិ៍សាត់—celebrated for marble stone carving, Kampong Luong floating town, and the Veal Veng Cardamom mountains) and Kampong Chhnang (ខេត្តកំពង់ឆ្នាំង—"Port of Pottery", whose clay vessels, prehistoric Samrong Sen shell midden, and Longvek historical belt anchor central Cambodia).',
              km: 'ភាគពាយ័ព្យមានខេត្តបន្ទាយមានជ័យ (បន្ទាយឆ្មារ និងភូមិស្នាយ) ខេត្តឧត្តរមានជ័យ (ប្រាសាទតាមាន់ធំលើភ្នំដងរែក) និងខេត្តប៉ៃលិន (តំបន់ត្បូងបុរាណ)។ នៅត្រើយខាងត្បូងបឹងគឺខេត្តពោធិ៍សាត់ (ល្បីចម្លាក់ថ្មកែវ និងភូមិបណ្តែតទឹកកំពង់ហ្លួង) និងខេត្តកំពង់ឆ្នាំង (កំពង់ផែក្អមឆ្នាំង សំរោងសែន និងតំបន់លង្វែក)។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'All eight Tonle Sap Basin provinces share seasonal agricultural and fisheries rhythms tied to the lake’s annual flood pulse.',
          km: 'ខេត្តទាំងប្រាំបីជុំវិញបឹងទន្លេសាបមានជីវភាពកសិកម្ម និងនេសាទផ្សារភ្ជាប់នឹងទឹកឡើង-ស្រកប្រចាំឆ្នាំ។',
        },
      ],
    },
    {
      id: 'region-coastal-and-highlands',
      number: 3,
      title: {
        en: 'The Coastal Zone & Plateau-Mountain Highlands: 10 Provinces of Sea, Peaks & Forests',
        km: 'តំបន់ឆ្នេរសមុទ្រ និងខ្ពង់រាប-ភ្នំ៖ ខេត្តទាំង ១០ នៃសមុទ្រ ភ្នំខ្ពស់ និងព្រៃធម្មជាតិ',
      },
      subtitle: {
        en: 'Kampot, Kep, Preah Sihanouk, Koh Kong, Kampong Speu, Preah Vihear, Stung Treng, Kratie, Mondulkiri & Ratanakiri',
        km: 'កំពត កែប ព្រះសីហនុ កោះកុង កំពង់ស្ពឺ ព្រះវិហារ ស្ទឹងត្រែង ក្រចេះ មណ្ឌលគិរី និងរតនគិរី',
      },
      quickOverview: {
        en: 'Cambodia’s four coastal provinces (Kampot, Kep, Preah Sihanouk, Koh Kong) pair GI pepper, sea-salt pans, deep-water ports, and coral islands with rainforests; while its six plateau-mountain provinces (Kampong Speu, Preah Vihear, Stung Treng, Kratie, Mondulkiri, Ratanakiri) guard Phnom Aural, two UNESCO temples (Preah Vihear & Koh Ker), Mekong Irrawaddy dolphins, volcanic lakes, and indigenous highland cultures.',
        km: 'ខេត្តឆ្នេរទាំងបួន (កំពត កែប ព្រះសីហនុ កោះកុង) ល្បីដោយម្រេច GI កំពង់ផែទឹកជ្រៅ និងកោះសមុទ្រ រីឯខេត្តខ្ពង់រាប-ភ្នំទាំងប្រាំមួយ (កំពង់ស្ពឺ ព្រះវិហារ ស្ទឹងត្រែង ក្រចេះ មណ្ឌលគិរី រតនគិរី) មានភ្នំឱរ៉ាល់ ប្រាសាទ UNESCO ព្រះវិហារ-កោះកេរ ផ្សោតទន្លេមេគង្គ និងវប្បធម៌ជនជាតិដើមភាគតិច។',
      },
      mapFocus: {
        label: { en: 'Coastal Zone & Northeastern Highlands', km: 'តំបន់ឆ្នេរ និងខ្ពង់រាបភាគឦសាន' },
        coordinates: [104.18, 10.61],
        zoom: 7.5,
        provinceId: 'kampot',
      },
      sourceIds: ['nis-cips-2024', 'unesco-preah-vihear', 'unesco-koh-ker', 'moe-cambodia', 'odc-cambodia'],
      relatedFigureIds: ['jayavarman-iv', 'suryavarman-i'],
      relatedInscriptionIds: ['k-380'],
      relatedEventIds: ['evt-2008-preah-vihear-unesco', 'evt-2023-koh-ker-unesco'],
      sections: [
        {
          id: 'coastal-four-provinces',
          heading: {
            en: 'Coastal Zone: Kampot, Kep, Preah Sihanouk & Koh Kong',
            km: 'តំបន់ឆ្នេរសមុទ្រ៖ កំពត កែប ព្រះសីហនុ និងកោះកុង',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['nis-cips-2024', 'fao-cambodia', 'moe-cambodia'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['bokor-mountain', 'koh-rong'],
          relatedProvinceIds: ['kampot', 'kep', 'preah-sihanouk', 'koh-kong'],
          paragraphs: [
            {
              en: 'Kampot (ខេត្តកំពត)—Cambodia’s principal 19th-century seaport under King Ang Duong—combines misty Bokor National Park (1,081 m), prehistoric limestone cave shrines (Phnom Chhngok, housing a 7th-century brick prasat inside a cavern), sea-salt fields, and world-renowned GI Kampot Pepper. Nestled beside it is Kep (ខេត្តកែប), Cambodia’s smallest province, famed for blue swimmer crab markets, Rabbit Island (Koh Tonsay), and modernist coastal villas. Preah Sihanouk (ខេត្តព្រះសីហនុ) anchors Cambodia’s sole international deep-sea port (opened 1960), Ream National Park, and the Koh Rong archipelago, while Koh Kong (ខេត្តកោះកុង) links Peam Krasaop’s vast mangroves and Tatai waterfalls to the towering Cardamom rainforests.',
              km: 'ខេត្តកំពតជាអតីតកំពង់ផែសំខាន់នាសតវត្សទី ១៩ មានឧទ្យានជាតិបូកគោ ល្អាងភ្នំឈ្ងោក (មានប្រាសាទឥដ្ឋសតវត្សទី ៧ ក្នុងល្អាង) ស្រែអំបិល និងម្រេចកំពត GI។ ខេត្តកែបជាខេត្តតូចជាងគេ ល្បីដោយផ្សារក្តាម និងកោះទន្សាយ។ ខេត្តព្រះសីហនុមានកំពង់ផែទឹកជ្រៅអន្តរជាតិ និងកោះរ៉ុង រីឯខេត្តកោះកុងមានព្រៃកោងកាងពាមក្រសោប និងព្រៃស្រោងជួរភ្នំក្រវាញ។',
            },
          ],
        },
        {
          id: 'highland-six-provinces',
          heading: {
            en: 'Plateau-Mountain Highlands: Kampong Speu, Preah Vihear, Stung Treng, Kratie, Mondulkiri & Ratanakiri',
            km: 'តំបន់ខ្ពង់រាប-ភ្នំ៖ កំពង់ស្ពឺ ព្រះវិហារ ស្ទឹងត្រែង ក្រចេះ មណ្ឌលគិរី និងរតនគិរី',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['nis-cips-2024', 'unesco-preah-vihear', 'unesco-koh-ker', 'odc-cambodia'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['phnom-aural', 'preah-vihear-temple', 'koh-ker', 'kampi-mekong-dolphins', 'bou-sra-waterfall', 'yeak-laom-lake'],
          relatedProvinceIds: ['kampong-speu', 'preah-vihear', 'stung-treng', 'kratie', 'mondulkiri', 'ratanakiri'],
          paragraphs: [
            {
              en: 'Kampong Speu (ខេត្តកំពង់ស្ពឺ) guards Cambodia’s highest peak—Phnom Aural (1,813 m)—alongside Kirirom pine plateau and GI Kampong Speu palm sugar orchards. Northward, Preah Vihear Province (ខេត្តព្រះវិហារ) uniquely boasts two UNESCO World Heritage sites—Preah Vihear Temple (2008) and Koh Ker (2023)—plus Preah Khan of Kampong Svay and dry-forest refuges for the Giant Ibis. Along the Upper Mekong lie Stung Treng (ខេត្តស្ទឹងត្រែង—Mekong Ramsar flooded-forest wetlands and the 3S river confluence) and Kratie (ខេត្តក្រចេះ—ancient Shambhupura at Sambor, colonial river town, and Kampi’s critically endangered Irrawaddy dolphins). Completing the northeast are Mondulkiri (ខេត្តមណ្ឌលគិរី—Cambodia’s largest yet most sparsely populated province, famed for Bou Sra Waterfall, cool rolling grasslands, coffee, and Bunong culture) and Ratanakiri (ខេត្តរតនគិរី—volcanic Yeak Laom Lake, Virachey National Park, red-earth hills, and Tampuan, Jarai, Kreung, and Brao communities).',
              km: 'ខេត្តកំពង់ស្ពឺមានកំពូលភ្នំឱរ៉ាល់ (១.៨១៣ ម៉ែត្រ) ខ្ពង់រាបគិរីរម្យ និងស្ករត្នោត GI។ ខេត្តព្រះវិហារមានបេតិកភណ្ឌពិភពលោក UNESCO ពីរគឺប្រាសាទព្រះវិហារ និងកោះកេរ ព្រមទាំងជម្រកត្រយងយក្ស។ តាមមេគង្គលើមានខេត្តស្ទឹងត្រែង (តំបន់ដីសើមរ៉ាមសារ និងចំណុចប្រសព្វទន្លេ 3S) និងខេត្តក្រចេះ (អតីតសម្ភុបុរៈ និងផ្សោតកាំពី)។ ភាគឦសានមានខេត្តមណ្ឌលគិរី (ខេត្តធំជាងគេ មានទឹកជ្រោះប៊ូស្រា និងវប្បធម៌ជនជាតិព្នង) និងខេត្តរតនគិរី (បឹងយក្សឡោម ឧទ្យានជាតិវីរៈជ័យ និងសហគមន៍ទំពួន ចារ៉ាយ គ្រឹង ព្រៅ)។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Preah Vihear Province uniquely hosts two UNESCO World Heritage Sites: Preah Vihear Temple (2008) and Koh Ker (2023).',
          km: 'ខេត្តព្រះវិហារជាខេត្តពិសេសដែលមានបេតិកភណ្ឌពិភពលោក UNESCO ចំនួនពីរ៖ ប្រាសាទព្រះវិហារ (២០០៨) និងកោះកេរ (២០២៣)។',
        },
      ],
    },
  ],
};
