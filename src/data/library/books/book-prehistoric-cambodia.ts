import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_PREHISTORIC_CAMBODIA: DigitalBook = {
  id: 'book-prehistoric-cambodia',
  bookNumber: 'Book I',
  collectionId: 'cambodian-history',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Prehistoric Cambodia: From Laang Spean to the Iron Age',
    km: 'កម្ពុជាសម័យបុរេប្រវត្តិ៖ ពីល្អាងស្ពានដល់យុគសម័យដែក',
  },
  subtitle: {
    en: 'Pleistocene cave dwellers, Hoabinhian foragers, circular earthworks, and the rise of metalworking societies in the Mekong basin',
    km: 'អ្នករស់នៅក្នុងល្អាងភ្នំនាសម័យប្លេស្តូសែន វប្បធម៌ហ្វាប៊ិញ ភូមិមូល និងការរីកចម្រើននៃសង្គមសំរឹទ្ធិ និងដែកក្នុងអាងទន្លេមេគង្គ',
  },
  introduction: {
    en: 'Long before sandstone towers rose across the plains of Angkor, human communities inhabited the limestone caves, forested uplands, and river terraces of present-day Cambodia for tens of thousands of years. Modern archaeological excavations—led jointly by Cambodian specialists from the Ministry of Culture and Fine Arts and international research missions—have revealed an unbroken prehistoric trajectory extending from Late Pleistocene stone toolmakers at Laang Spean through Hoabinhian hunter-gatherers, early rice-cultivating Neolithic villages, Bronze Age craft networks, and densely populated Iron Age communities along the Tonle Sap and Mekong corridors.',
    km: 'យូរមុនពេលប្រាសាទថ្មភក់ដ៏អស្ចារ្យត្រូវបានសាងសង់នៅលើវាលទំនាបអង្គរ សហគមន៍មនុស្សបានរស់នៅក្នុងល្អាងថ្មកំបោរ តំបន់ខ្ពង់រាបព្រៃឈើ និងដងទន្លេនៃប្រទេសកម្ពុជាបច្ចុប្បន្នអស់រយៈពេលរាប់ម៉ឺនឆ្នាំមកហើយ។ កំណាយបុរាណវិទ្យាទំនើប ដែលដឹកនាំរួមគ្នាដោយអ្នកជំនាញកម្ពុជានៃក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ និងបេសកកម្មស្រាវជ្រាវអន្តរជាតិ បានបង្ហាញឱ្យឃើញនូវដំណើរវិវត្តន៍បុរេប្រវត្តិដែលតភ្ជាប់គ្នា ចាប់ពីអ្នកធ្វើឧបករណ៍ថ្មនាសម័យប្លេស្តូសែនចុងក្រោយនៅល្អាងស្ពាន រហូតដល់អ្នកប្រមាញ់និងប្រមូលផលវប្បធម៌ហ្វាប៊ិញ ភូមិកសិកម្មយុគថ្មរំលីង សហគមន៍យុគសំរឹទ្ធិ និងសហគមន៍យុគដែកដ៏មមាញឹកតាមបណ្តោយបឹងទន្លេសាប និងទន្លេមេគង្គ។',
  },
  coverPhotoEntity: { scope: 'provinces', entityId: 'battambang' },
  coverAccent: '#5c4b37',
  periodIds: ['prehistoric-funan'],
  relatedProvinceIds: ['battambang', 'kampong-chhnang', 'tboung-khmum', 'banteay-meanchey', 'prey-veng', 'siem-reap'],
  relatedLandmarkIds: ['phnom-sampeau', 'tonle-sap'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['fcpm-laang-spean', 'efeo-khmer-history', 'national-museum-kh', 'cks-khmer-studies'],
  chapters: [
    {
      id: 'laang-spean-pleistocene-hoabinhian',
      number: 1,
      title: {
        en: 'Laang Spean and the Deepest Roots of Human Presence',
        km: 'ល្អាងស្ពាន និងឫសគល់ដ៏ចំណាស់បំផុតនៃវត្តមានមនុស្ស',
      },
      subtitle: {
        en: '71,000 years of stratigraphy in Battambang’s karst highlands',
        km: 'ស្រទាប់ដីបុរាណវិទ្យាអាយុកាល ៧១.០០០ ឆ្នាំ នៅតំបន់ភ្នំថ្មកំបោរខេត្តបាត់ដំបង',
      },
      quickOverview: {
        en: 'Laang Spean ("Cave of the Bridges") in Battambang Province preserves Cambodia’s most complete dated prehistoric sequence, spanning Late Pleistocene flake industries (~71,000 BP), the Hoabinhian technocomplex (c. 11,000–5,000 BP), and Neolithic burials.',
        km: 'ល្អាងស្ពាន ក្នុងខេត្តបាត់ដំបង រក្សាទុកនូវស្រទាប់បុរេប្រវត្តិដែលមានកាលបរិច្ឆេទច្បាស់លាស់បំផុតរបស់កម្ពុជា ចាប់ពីឧបករណ៍ថ្មសម័យប្លេស្តូសែនចុងក្រោយ (ប្រហែល ៧១.០០០ ឆ្នាំមុន) វប្បធម៌ហ្វាប៊ិញ (ប្រហែល ១១.០០០–៥.០០០ ឆ្នាំមុន) រហូតដល់ផ្នូរសពយុគថ្មរំលីង។',
      },
      mapFocus: {
        label: { en: 'Battambang Karst Region (Laang Spean)', km: 'តំបន់ភ្នំថ្មកំបោរខេត្តបាត់ដំបង (ល្អាងស្ពាន)' },
        coordinates: [102.93, 12.85],
        zoom: 9.5,
        provinceId: 'battambang',
      },
      sourceIds: ['fcpm-laang-spean', 'efeo-khmer-history'],
      relatedFigureIds: [],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-laang-spean-pleistocene', 'evt-laang-spean-hoabinhian'],
      sections: [
        {
          id: 'excavation-history',
          heading: {
            en: 'Two Generations of Stratigraphic Discovery',
            km: 'ការស្រាវជ្រាវស្រទាប់ដីបុរាណវិទ្យាពីរជំនាន់',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['fcpm-laang-spean'],
          glossaryTermIds: [],
          relatedLandmarkIds: [],
          relatedProvinceIds: ['battambang'],
          paragraphs: [
            {
              en: 'Situated inside a broad limestone karst cavern on Phnom Teak Treang in western Battambang Province, Laang Spean ("Cave of the Bridges", named for the natural limestone arches spanning its collapsed roof) is the foundational reference site for Cambodian prehistory. Between 1965 and 1970, French archaeologists Cécile and Roland Mourer conducted pioneering excavations at the cave, obtaining Cambodia’s first radiocarbon dates and demonstrating that the interior plains of mainland Southeast Asia supported continuous prehistoric occupation long before Indianized state formation.',
              km: 'ស្ថិតនៅក្នុងល្អាងភ្នំថ្មកំបោរដ៏ធំមួយលើភ្នំទាក់ទ្រាំង ភាគខាងលិចខេត្តបាត់ដំបង ស្ថានីយល្អាងស្ពាន គឺជាស្ថានីយយោងដ៏សំខាន់បំផុតសម្រាប់ការសិក្សាបុរេប្រវត្តិសាស្ត្រកម្ពុជា។ ចន្លោះឆ្នាំ ១៩៦៥ និង ១៩៧០ បុរាណវិទូបារាំង សេស៊ីល និង រ៉ូឡង់ មូរ៉េ (Cécile and Roland Mourer) បានធ្វើកំណាយត្រួសត្រាយនៅល្អាងនេះ ដោយទទួលបានកាលបរិច្ឆេទកាបូនវិទ្យុសកម្មដំបូងគេនៅកម្ពុជា និងបង្ហាញថាវាលទំនាបខាងក្នុងនៃអាស៊ីអាគ្នេយ៍ដីគោកមានមនុស្សរស់នៅជាបន្តបន្ទាប់យូរមកហើយ មុនពេលមានការបង្កើតរដ្ឋសម័យបុរាណ។',
            },
            {
              en: 'After decades of interruption caused by war and post-conflict recovery, systematic research resumed in 2009 through the Franco-Cambodian Prehistoric Mission (FCPM), co-directed by Cambodian archaeologist Heng Sophady (Ministry of Culture and Fine Arts) and French prehistorian Hubert Forestier (Muséum national d’histoire naturelle). Digging several meters deeper than the 1960s trenches and combining Accelerator Mass Spectrometry (AMS) radiocarbon dating with Optically Stimulated Luminescence (OSL) dating of cave sediments, the FCPM established a finely resolved three-phase cultural sequence stretching across roughly 71,000 years.',
              km: 'បន្ទាប់ពីការផ្អាកអស់ជាច្រើនទសវត្សរ៍ដោយសារសង្គ្រាម ការស្រាវជ្រាវជាប្រព័ន្ធបានចាប់ផ្តើមឡើងវិញនៅឆ្នាំ ២០០៩ តាមរយៈបេសកកម្មបុរេប្រវត្តិបារាំង-កម្ពុជា (FCPM) ដែលដឹកនាំរួមគ្នាដោយបុរាណវិទូកម្ពុជា លោក ហេង សុផាឌី (ក្រសួងវប្បធម៌ និងវិចិត្រសិល្បៈ) និងបុរាណវិទូបារាំង ហ៊ុយប៊ែរ ហ្វ័រេស្ទីយេ (Hubert Forestier)។ តាមរយៈការជីកជ្រៅជាងរណ្តៅទសវត្សរ៍ ១៩៦០ និងការប្រើបច្ចេកទេសកំណត់អាយុកាលកាបូនវិទ្យុសកម្ម (AMS) រួមជាមួយបច្ចេកទេសពន្លឺ OSL ក្រុមស្រាវជ្រាវបានបង្កើតលំដាប់វប្បធម៌បីដំណាក់កាលយ៉ាងច្បាស់លាស់ដែលលាតសន្ធឹងប្រមាណ ៧១.០០០ ឆ្នាំ។',
            },
          ],
        },
        {
          id: 'hoabinhian-foragers',
          heading: {
            en: 'Late Pleistocene Flakes and the Hoabinhian Technocomplex',
            km: 'ឧបករណ៍ថ្មប្លេស្តូសែន និងវប្បធម៌ហ្វាប៊ិញ',
          },
          evidenceLevel: 'established-evidence',
          uncertaintyNote: {
            en: 'Exact arrival dates for anatomically modern humans in interior mainland Southeast Asia continue to be refined as additional OSL and radiometric samples are published across Cambodia, Laos, and Vietnam.',
            km: 'កាលបរិច្ឆេទពិតប្រាកដនៃការមកដល់របស់មនុស្សទំនើបដំបូងនៅតំបន់ដីគោកអាស៊ីអាគ្នេយ៍ នៅតែបន្តត្រូវបានកែសម្រួលបន្ថែម តាមរយៈការស្រាវជ្រាវថ្មីៗនៅកម្ពុជា ឡាវ និងវៀតណាម។',
          },
          sourceIds: ['fcpm-laang-spean'],
          glossaryTermIds: [],
          relatedLandmarkIds: [],
          relatedProvinceIds: ['battambang'],
          paragraphs: [
            {
              en: 'The deepest occupation horizons at Laang Spean—dated by OSL to roughly 71,000 to 26,000 years Before Present (BP)—contain small flake tools and multiplatform stone cores struck from hornfels and chert. Above these Late Pleistocene deposits lies Cambodia’s clearest stratified record of the Hoabinhian technocomplex (approximately 11,000 to 5,000 cal BP). Hoabinhian communities were mobile tropical forest hunter-gatherers who shaped river cobbles on one face ("unifacial pebble tools" or sumatraliths) to chop wood, process bamboo, crack nuts, and butcher game.',
              km: 'ស្រទាប់រស់នៅជ្រៅបំផុតនៅល្អាងស្ពាន ដែលកំណត់អាយុដោយ OSL ប្រហែល ៧១.០០០ ដល់ ២៦.០០០ ឆ្នាំមុន មានឧបករណ៍បំណែកថ្មតូចៗ និងស្នូលថ្មដែលធ្វើពីថ្មហនហ្វែល និងថ្មឆឺត។ នៅខាងលើស្រទាប់ប្លេស្តូសែននេះ គឺជាភស្តុតាងច្បាស់លាស់បំផុតនៅកម្ពុជានៃវប្បធម៌ហ្វាប៊ិញ (ប្រហែល ១១.០០០ ដល់ ៥.០០០ ឆ្នាំមុន)។ សហគមន៍ហ្វាប៊ិញគឺជាអ្នកប្រមាញ់ និងប្រមូលផលក្នុងព្រៃត្រូពិកដែលផលិតឧបករណ៍ពីក្រួសទន្លេដោយបំបែកតែម្ខាង សម្រាប់កាប់ឈើ ច្នៃឫស្សី បំបែកគ្រាប់ឈើ និងកាត់សាច់សត្វព្រៃ។',
            },
            {
              en: 'Faunal assemblages recovered from the Hoabinhian layers reveal a rich tropical diet that included deer, wild bovids, rhinoceros, tortoises, freshwater fish, and vast quantities of land and river mollusks. Rather than viewing Hoabinhian cobble tools as "primitive", modern lithic specialists note that stone tools in tropical Southeast Asia likely served primarily to manufacture and maintain a far more diverse toolkit of bamboo, rattan, and hardwood—organic materials that rarely survive in humid cave soils.',
              km: 'សំណល់ឆ្អឹងសត្វដែលរកឃើញក្នុងស្រទាប់វប្បធម៌ហ្វាប៊ិញ បង្ហាញពីរបបអាហារដ៏សម្បូរបែប រួមមានសត្វក្តាន់ គោព្រៃ រមាស អណ្តើក ត្រីទឹកសាប និងខ្យងខ្ចៅទឹកសាបយ៉ាងច្រើនសន្ធឹកសន្ធាប់។ ជំនួសឱ្យការមើលថាឧបករណ៍ថ្មក្រួសហ្វាប៊ិញមានលក្ខណៈអន់ថយ អ្នកជំនាញឧបករណ៍ថ្មទំនើបពន្យល់ថា ឧបករណ៍ថ្មទាំងនោះភាគច្រើនត្រូវបានប្រើដើម្បីផលិត និងជួសជុលឧបករណ៍ធ្វើពីឫស្សី ផ្តៅ និងឈើរឹង ដែលជាសម្ភារៈសរីរាង្គមិនងាយសេសសល់ក្នុងដីល្អាងដែលមានសំណើម។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Laang Spean documents ~71,000 years of human presence in Battambang Province.',
          km: 'ល្អាងស្ពានបង្ហាញភស្តុតាងវត្តមានមនុស្សប្រមាណ ៧១.០០០ ឆ្នាំនៅខេត្តបាត់ដំបង។',
        },
        {
          en: 'Hoabinhian communities (c. 11,000–5,000 BP) thrived as forest hunter-gatherers using unifacial cobble tools and bamboo technologies.',
          km: 'សហគមន៍ហ្វាប៊ិញ (ប្រហែល ១១.០០០–៥.០០០ ឆ្នាំមុន) រស់នៅដោយការប្រមាញ់ និងប្រមូលផលដោយប្រើឧបករណ៍ថ្មក្រួស និងឫស្សី។',
        },
      ],
    },
    {
      id: 'neolithic-agriculture-earthworks',
      number: 2,
      title: {
        en: 'Neolithic Villages, Early Agriculture, and Circular Earthworks',
        km: 'ភូមិយុគថ្មរំលីង កសិកម្មដំបូង និងភូមិមូលបុរាណ',
      },
      subtitle: {
        en: 'Samrong Sen, the red-soil plateau of Memot and Krek, and settled rice-farming communities',
        km: 'សំរោងសែន ខ្ពង់រាបដីក្រហមមេមត់ និងក្រែក និងសហគមន៍ដាំស្រូវដំបូង',
      },
      quickOverview: {
        en: 'Between roughly 2500 and 500 BCE, Neolithic communities established settled villages across Cambodia’s floodplains and eastern basaltic plateaus—leaving behind polished stone adzes, cord-marked ceramics, shell ornaments, and enigmatic circular earthworks in Tboung Khmum and Kampong Cham.',
        km: 'ចន្លោះប្រហែល ២៥០០ ដល់ ៥០០ ឆ្នាំមុនគ.ស. សហគមន៍យុគថ្មរំលីងបានបង្កើតភូមិតាំងទីលំនៅអចិន្ត្រៃយ៍នៅតាមវាលទំនាប និងខ្ពង់រាបដីក្រហមភាគខាងកើត ដោយបន្សល់ទុកពូថៅថ្មរំលីង កុលាលភាជន៍ គ្រឿងអលង្ការសំបកខ្យង និងភូមិមូលដ៏គួរឱ្យចាប់អារម្មណ៍នៅត្បូងឃ្មុំ និងកំពង់ចាម។',
      },
      mapFocus: {
        label: { en: 'Samrong Sen & Memot Red-Soil Plateau', km: 'សំរោងសែន និងខ្ពង់រាបដីក្រហមមេមត់' },
        coordinates: [105.98, 11.82],
        zoom: 8.5,
        provinceId: 'tboung-khmum',
      },
      sourceIds: ['fcpm-laang-spean', 'efeo-khmer-history', 'national-museum-kh'],
      relatedFigureIds: [],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-samrong-sen-neolithic'],
      sections: [
        {
          id: 'neolithic-transition',
          heading: {
            en: 'Polished Stone, Pottery, and the Arrival of Farming',
            km: 'ថ្មរំលីង កុលាលភាជន៍ និងការចាប់ផ្តើមកសិកម្ម',
          },
          evidenceLevel: 'archaeological-interpretation',
          sourceIds: ['fcpm-laang-spean', 'efeo-khmer-history'],
          glossaryTermIds: [],
          relatedLandmarkIds: [],
          relatedProvinceIds: ['battambang', 'kampong-chhnang'],
          paragraphs: [
            {
              en: 'In the uppermost strata of Laang Spean, excavators uncovered five Neolithic human burials dated around 3,310 BP (c. 1360 BCE), interred with finely polished stone adzes, shell beads, pig bones, and decorated pottery vessels. Similar Neolithic horizons appear across mainland Southeast Asia during the late third and second millennia BCE, reflecting the spread of domesticated rice (Oryza sativa), domesticated pigs and dogs, and sedentary village lifeways linked to Austroasiatic-speaking populations—the linguistic ancestors of the Khmer people.',
              km: 'នៅស្រទាប់លើបង្អស់នៃល្អាងស្ពាន បុរាណវិទូបានរកឃើញផ្នូរសពមនុស្សយុគថ្មរំលីងចំនួន ៥ ដែលមានអាយុកាលប្រហែល ៣.៣១០ ឆ្នាំមុន (ប្រហែល ១៣៦០ មុនគ.ស.) ដោយមានកប់ភ្ជាប់នូវពូថៅថ្មរំលីងយ៉ាងស្អាត អង្កាំសំបកខ្យង ឆ្អឹងជ្រូក និងកុលាលភាជន៍មានក្បាច់រចនា។ ភស្តុតាងស្រដៀងគ្នានេះលេចឡើងពាសពេញអាស៊ីអាគ្នេយ៍ដីគោកនាសហស្សវត្សរ៍ទី ៣ និងទី ២ មុនគ.ស. ដែលឆ្លុះបញ្ចាំងពីការរីកសាយភាយនៃការដាំដុះស្រូវ ការចិញ្ចឹមជ្រូកនិងឆ្កែ និងជីវភាពរស់នៅជាភូមិអចិន្ត្រៃយ៍របស់ក្រុមមនុស្សនិយាយអម្បូរភាសាអូស្ត្រូអាស៊ី ដែលជាបុព្វបុរសភាសារបស់ជនជាតិខ្មែរ។',
            },
            {
              en: 'At Samrong Sen—a massive shell midden along the Chinit River in Kampong Chhnang Province first studied by Henri Mansuy in 1902 and later reassessed by modern Cambodian and international teams—archaeologists documented deep layers of freshwater shells, bone harpoons, stone rings, shouldered adzes, ceramic spindle whorls, and early bronze traces. Samrong Sen illustrates how communities adapted ingeniously to the seasonal flood pulse of the Tonle Sap system, combining fishing, shellfish harvesting, and wetland cultivation.',
              km: 'នៅស្ថានីយសំរោងសែន ដែលជាទួលសំបកខ្យងដ៏ធំតាមដងស្ទឹងជីនិតក្នុងខេត្តកំពង់ឆ្នាំង សិក្សាដំបូងដោយ ហង់រី ម៉ង់ស៊ុយ (Henri Mansuy) នៅឆ្នាំ ១៩០២ បុរាណវិទូបានរកឃើញស្រទាប់សំបកខ្យងទឹកសាបយ៉ាងក្រាស់ ផ្លែស្នឆ្អឹង កងដៃថ្ម ពូថៅថ្មមានស្មា កង់អំបោះដីដុត និងដានសំរឹទ្ធិដំបូង។ សំរោងសែនបង្ហាញពីភាពឆ្លាតវៃរបស់សហគមន៍បុរាណក្នុងការសម្របខ្លួនតាមរដូវទឹកឡើង-ស្រកនៃបឹងទន្លេសាប ដោយរួមបញ្ចូលការនេសាទ ការប្រមូលខ្យងខ្ចៅ និងការដាំដុះតាមវាលទំនាប។',
            },
          ],
        },
        {
          id: 'circular-earthworks',
          heading: {
            en: 'The Circular Earthworks (Phum Moul) of Eastern Cambodia',
            km: 'ភូមិមូលបុរាណនៅភាគខាងកើតកម្ពុជា',
          },
          evidenceLevel: 'scholarly-debate',
          uncertaintyNote: {
            en: 'The exact social function of the concentric embankment-and-ditch enclosures—whether primarily defensive, ritual, livestock-related, or territorial—remains actively debated among archaeologists.',
            km: 'មុខងារសង្គមពិតប្រាកដនៃកំពែងដី និងគូទឹករាងមូលទាំងនេះ (ថាតើសម្រាប់ការពារ ពិធីសាសនា ឬព្រំដែនសហគមន៍) នៅតែជាប្រធានបទជជែកដេញដោលក្នុងចំណោមបុរាណវិទូ។',
          },
          sourceIds: ['efeo-khmer-history', 'cks-khmer-studies'],
          glossaryTermIds: [],
          relatedLandmarkIds: [],
          relatedProvinceIds: ['tboung-khmum', 'kampong-cham'],
          paragraphs: [
            {
              en: 'Across the fertile red volcanic soils of Memot and Krek in present-day Tboung Khmum Province (and extending across the border into southern Vietnam), aerial photography in the 1950s and subsequent surveys by Bernard-Philippe Groslier and the Memot Centre for Archaeology identified dozens of striking circular earthworks (locally called phum moul or banteay kou). Typically measuring 150 to 250 meters in diameter, each site consists of an outer earthen rampart, an inner concentric ditch, and a flat central habitation platform accessed via one or two causeways.',
              km: 'នៅលើតំបន់ដីក្រហមដ៏មានជីជាតិនៃស្រុកមេមត់ និងពញាក្រែក ក្នុងខេត្តត្បូងឃ្មុំបច្ចុប្បន្ន រូបភាពពីលើអាកាសនាទសវត្សរ៍ ១៩៥០ និងការអង្កេតបន្តដោយ ប៊ែរណាដ-ហ្វីលីព ក្រូស្លីយេ (Bernard-Philippe Groslier) និងមជ្ឈមណ្ឌលបុរាណវិទ្យាមេមត់ បានរកឃើញស្ថានីយភូមិមូលរាប់សិបកន្លែង។ ជាទូទៅមានអង្កត់ផ្ចិតពី ១៥០ ទៅ ២៥០ ម៉ែត្រ ស្ថានីយនីមួយៗមានកំពែងដីខាងក្រៅ គូទឹករាងរង្វង់ខាងក្នុង និងទីទួលកណ្តាលរាបស្មើសម្រាប់រស់នៅដែលមានផ្លូវចូលមួយ ឬពីរ។',
            },
            {
              en: 'Excavations at Krek 52/62 and neighboring earthworks recovered thousands of polished stone tools, glass-like lithic bangles, ceramic vessels tempered with rice husks, and evidence of specialized stone-working workshops dating broadly between c. 2300 and 500 BCE. Acidic red soils have largely dissolved human bone and metal, making chronology challenging, yet the uniform geometric planning of dozens of earthworks reveals coordinated community labor and shared regional traditions centuries before the emergence of kingdoms.',
              km: 'កំណាយនៅស្ថានីយក្រែក ៥២/៦២ និងភូមិមូលជិតខាងបានរកឃើញឧបករណ៍ថ្មរំលីងរាប់ពាន់ កងដៃថ្ម និងកុលាលភាជន៍លាយអង្កាមស្រូវ ដែលមានអាយុកាលចន្លោះប្រហែល ២៣០០ ដល់ ៥០០ ឆ្នាំមុនគ.ស.។ ទោះបីជាដីក្រហមមានជាតិអាស៊ីតបានរំលាយឆ្អឹងមនុស្សអស់ភាគច្រើនក៏ដោយ ក៏ប្លង់រាងមូលដូចៗគ្នានៃភូមិមូលរាប់សិបកន្លែងបង្ហាញពីការរៀបចំកម្លាំងពលកម្មសហគមន៍ និងប្រពៃណីតំបន់រួមគ្នាជាច្រើនសតវត្សមុនការកកើតរដ្ឋដំបូង។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Rice cultivation, domesticated animals, and polished stone tools spread across Cambodia by the second millennium BCE.',
          km: 'ការដាំដុះស្រូវ ការចិញ្ចឹមសត្វ និងឧបករណ៍ថ្មរំលីងបានរីកសាយភាយនៅកម្ពុជានាសហស្សវត្សរ៍ទី ២ មុនគ.ស.។',
        },
        {
          en: 'Dozens of circular earthworks (phum moul) in Tboung Khmum reveal organized prehistoric village planning.',
          km: 'ភូមិមូលរាប់សិបកន្លែងនៅខេត្តត្បូងឃ្មុំបង្ហាញពីការរៀបចំភូមិបុរាណមានរបៀបរៀបរយ។',
        },
      ],
    },
    {
      id: 'bronze-iron-age-societies',
      number: 3,
      title: {
        en: 'Bronze, Iron, Trade Networks, and the Threshold of History',
        km: 'យុគសំរឹទ្ធិ យុគដែក បណ្តាញពាណិជ្ជកម្ម និងច្រកចូលសម័យប្រវត្តិសាស្ត្រ',
      },
      subtitle: {
        en: 'Koh Ta Meas, Phum Snay, Prohear, and the rise of social complexity (c. 1500 BCE – 200 CE)',
        km: 'កោះតាមាស ភូមិស្នាយ ប្រហ៊ា និងការកកើតសង្គមស្មុគស្មាញ (ប្រហែល ១៥០០ មុនគ.ស. – គ.ស. ២០០)',
      },
      quickOverview: {
        en: 'By the first millennium BCE, Bronze and Iron Age communities at Koh Ta Meas (inside the future West Baray), Phum Snay, and Prohear forged metal tools and weapons, buried elites with bronze drums, gold, agate, and carnelian beads, and connected Cambodia to trans-Asian maritime trade.',
        km: 'នៅសហស្សវត្សរ៍ទី ១ មុនគ.ស. សហគមន៍យុគសំរឹទ្ធិ និងដែកនៅកោះតាមាស (ក្នុងបារាយណ៍ខាងលិចបច្ចុប្បន្ន) ភូមិស្នាយ និងប្រហ៊ា បានផលិតឧបករណ៍និងអាវុធលោហៈ កប់សពអ្នកមានអំណាចជាមួយស្គរមហោរធឹក មាស និងអង្កាំថ្មមានតម្លៃ ព្រមទាំងតភ្ជាប់កម្ពុជាទៅនឹងពាណិជ្ជកម្មសមុទ្រអាស៊ី។',
      },
      mapFocus: {
        label: { en: 'Koh Ta Meas (West Baray) & Phum Snay', km: 'កោះតាមាស (បារាយណ៍ខាងលិច) និងភូមិស្នាយ' },
        coordinates: [103.78, 13.43],
        zoom: 9.0,
        provinceId: 'siem-reap',
      },
      sourceIds: ['efeo-khmer-history', 'national-museum-kh', 'apsara-authority'],
      relatedFigureIds: [],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-iron-age-prohear-snay'],
      sections: [
        {
          id: 'bronze-koh-ta-meas',
          heading: {
            en: 'Bronze Age Communities Beneath Angkor',
            km: 'សហគមន៍យុគសំរឹទ្ធិនៅក្រោមដីតំបន់អង្គរ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['efeo-khmer-history', 'apsara-authority'],
          glossaryTermIds: ['baray'],
          relatedLandmarkIds: ['west-baray'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Excavations at Koh Ta Meas—a prehistoric burial mound situated right inside the western basin of Angkor’s West Baray—demonstrated that the Angkor plain was already home to thriving Bronze Age communities around 1100–800 BCE, nearly two millennia before the classical Khmer Empire. Researchers uncovered 27 human burials accompanied by bronze jewelry, ceramic vessels, pig sacrifices, and stone tools, proving continuous human habitation in the Siem Reap floodplain.',
              km: 'កំណាយនៅស្ថានីយកោះតាមាស ដែលជាទួលផ្នូរបុរេប្រវត្តិស្ថិតនៅខាងក្នុងអាងបារាយណ៍ខាងលិចនៃតំបន់អង្គរ បានបង្ហាញថាវាលទំនាបអង្គរធ្លាប់ជាទីលំនៅរបស់សហគមន៍យុគសំរឹទ្ធិដ៏រីកចម្រើនតាំងពីប្រហែល ១១០០–៨០០ ឆ្នាំមុនគ.ស. ពោលគឺជិតពីរសហស្សវត្សរ៍មុនអាណាចក្រអង្គរ។ អ្នកស្រាវជ្រាវបានរកឃើញផ្នូរសពមនុស្សចំនួន ២៧ ជាមួយគ្រឿងអលង្ការសំរឹទ្ធិ កុលាលភាជន៍ និងឧបករណ៍ថ្ម ដែលបញ្ជាក់ពីការរស់នៅជាបន្តបន្ទាប់លើវាលទំនាបសៀមរាប។',
            },
          ],
        },
        {
          id: 'iron-age-wealth-trade',
          heading: {
            en: 'Iron Age Metallurgy, Social Hierarchy, and Early Maritime Links',
            km: 'លោហកម្មយុគដែក ឋានានុក្រមសង្គម និងការតភ្ជាប់ពាណិជ្ជកម្មដំបូង',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['efeo-khmer-history', 'national-museum-kh'],
          glossaryTermIds: [],
          relatedLandmarkIds: [],
          relatedProvinceIds: ['banteay-meanchey', 'prey-veng'],
          paragraphs: [
            {
              en: 'From roughly 500 BCE to 200 CE, the widespread adoption of ironworking transformed agriculture, warfare, and craft specialization. Iron plowshares and sickles enabled communities around the Tonle Sap and Lower Mekong to clear dense forests and expand wet-rice agriculture. Excavations at Phum Snay in Banteay Meanchey Province revealed burials containing iron swords, daggers, projectile points, ceramic epaulettes, glass beads, and occasional evidence of cranial trauma—signaling rising territorial competition and hereditary leadership.',
              km: 'ចាប់ពីប្រហែល ៥០០ ឆ្នាំមុនគ.ស. ដល់ គ.ស. ២០០ ការប្រើប្រាស់ដែកយ៉ាងទូលំទូលាយបានផ្លាស់ប្តូរកសិកម្ម សង្គ្រាម និងសិប្បកម្ម។ ផាលនង្គ័ល និងកណ្តៀវដែកបានអនុញ្ញាតឱ្យសហគមន៍ជុំវិញបឹងទន្លេសាប និងទន្លេមេគង្គក្រោម កាប់ឆ្ការព្រៃ និងពង្រីកការដាំស្រូវទឹក។ កំណាយនៅភូមិស្នាយ ក្នុងខេត្តបន្ទាយមានជ័យ បានរកឃើញផ្នូរសពដែលមានដាវដែក កាំបិត ផ្លែព្រួញ គ្រឿងការពារស្មា អង្កាំកញ្ចក់ និងស្លាកស្នាមរបួសលើលលាដ៍ក្បាល ដែលឆ្លុះបញ្ចាំងពីការប្រកួតប្រជែងដែនដី និងការលេចឡើងនៃអ្នកដឹកនាំសហគមន៍។',
            },
            {
              en: 'Further southeast at Prohear in Prey Veng Province, joint Cambodian-German rescue excavations uncovered extraordinarily rich Iron Age graves dating from roughly 500 BCE to 100 CE. Alongside Dong Son-type bronze drums, iron implements, and glass ornaments, graves contained gold-silver earrings, carnelian and agate beads traced to South Asian workshops, and water-buffalo sacrifices. These discoveries show that Cambodia’s late prehistoric societies were never isolated backwaters; rather, they were active participants in regional riverine and maritime trade networks that directly paved the way for Funan and early urban civilization.',
              km: 'នៅភាគអាគ្នេយ៍ឯស្ថានីយប្រហ៊ា ក្នុងខេត្តព្រៃវែង កំណាយសង្គ្រោះរួមគ្នារវាងកម្ពុជា និងអាល្លឺម៉ង់ បានរកឃើញផ្នូរសពយុគដែកដ៏សម្បូរបែបអាយុកាលប្រហែល ៥០០ មុនគ.ស. ដល់ គ.ស. ១០០។ ក្រៅពីស្គរសំរឹទ្ធិប្រភេទដុងសឺន ឧបករណ៍ដែក និងអង្កាំកញ្ចក់ ផ្នូរទាំងនោះមានក្រវិលមាសលាយប្រាក់ និងអង្កាំថ្មអាហ្គេត និងខានេលៀនដែលមានប្រភពពីអាស៊ីខាងត្បូង។ របកគំហើញទាំងនេះបញ្ជាក់ថាសង្គមបុរេប្រវត្តិចុងក្រោយរបស់កម្ពុជាមិនមែននៅដាច់ស្រយាលឡើយ ប៉ុន្តែជាដៃគូសកម្មក្នុងបណ្តាញពាណិជ្ជកម្មតាមទន្លេ និងសមុទ្រ ដែលជាស្ពានផ្ទាល់ឈានទៅរកការកកើតអាណាចក្រហ្វូណន។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Bronze Age burials at Koh Ta Meas prove continuous habitation on the Angkor plain by ~1100–800 BCE.',
          km: 'ផ្នូរយុគសំរឹទ្ធិនៅកោះតាមាសបញ្ជាក់ពីការតាំងទីលំនៅលើវាលទំនាបអង្គរតាំងពីប្រហែល ១១០០–៨០០ មុនគ.ស.។',
        },
        {
          en: 'Iron Age cemeteries at Phum Snay and Prohear reveal elite wealth, metallurgy, and trade links reaching South and East Asia.',
          km: 'ផ្នូរយុគដែកនៅភូមិស្នាយ និងប្រហ៊ា បង្ហាញពីទ្រព្យសម្បត្តិ លោហកម្ម និងពាណិជ្ជកម្មឆ្លងតំបន់ជាមួយអាស៊ីខាងត្បូង និងអាស៊ីបូព៌ា។',
        },
      ],
    },
  ],
};
