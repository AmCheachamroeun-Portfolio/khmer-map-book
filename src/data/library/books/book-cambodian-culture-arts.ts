import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_CAMBODIAN_CULTURE_ARTS: DigitalBook = {
  id: 'book-cambodian-culture-arts',
  bookNumber: 'Living Heritage',
  collectionId: 'culture-arts-literature',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Cambodian Traditional Arts, Architecture, Textiles, Cuisine & Literature',
    km: 'សិល្បៈប្រពៃណី ស្ថាបត្យកម្ម វាយនភណ្ឌ ម្ហូបអាហារ និងអក្សរសាស្ត្រខ្មែរ',
  },
  subtitle: {
    en: 'Royal Ballet, Sbek Thom, Pinpeat, Khmer stilt houses and pagodas, Krama and Sampot Hol, culinary traditions, and classical literature',
    km: 'របាំព្រះរាជទ្រព្យ ស្បែកធំ ភ្លេងពិណពាទ្យ ផ្ទះប្រពៃណីខ្មែរនិងវត្តអារាម ក្រមានិងសំពត់ហូល ម្ហូបខ្មែរ និងអក្សរសាស្ត្របុរាណ',
  },
  introduction: {
    en: 'Cambodia’s heritage is not confined to ancient stone ruins; it lives daily in classical gesture, musical percussion, handwoven silk and cotton, elevated timber homes, aromatic herbal pastes, and oral poetry. Seven Cambodian living traditions have earned UNESCO Intangible Cultural Heritage recognition—from the Royal Ballet (2008) to the iconic Krama textile (December 2024). This book brings together Cambodia’s performing arts, vernacular architecture, textiles, culinary foundations, and literary classics.',
    km: 'បេតិកភណ្ឌកម្ពុជាមិនមែនមានតែប្រាសាទថ្មបុរាណប៉ុណ្ណោះទេ ប៉ុន្តែរស់រវើកជារៀងរាល់ថ្ងៃក្នុងក្បាច់របាំបុរាណ តន្ត្រីប្រពៃណី សូត្រនិងក្រមាត្បាញដោយដៃ ផ្ទះឈើខ្ពស់ផុតពីដី គ្រឿងទេសម្ហូបខ្មែរ និងកំណាព្យអក្សរសាស្ត្រ។ ប្រពៃណីរស់រវើកចំនួន ៧ របស់កម្ពុជាត្រូវបានចុះបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបី UNESCO ពីរបាំព្រះរាជទ្រព្យ (២០០៨) រហូតដល់ក្រមាខ្មែរ (ធ្នូ ២០២៤)។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'royal-palace' },
  coverAccent: '#7e3b3b',
  periodIds: ['classical-angkor', 'post-angkor', 'modern-cambodia'],
  relatedProvinceIds: ['phnom-penh', 'siem-reap', 'takeo', 'kandal', 'kampot', 'battambang'],
  relatedLandmarkIds: ['royal-palace', 'national-museum-of-cambodia', 'silver-pagoda'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['unesco-ich-kh', 'yosothor', 'bophana-center', 'national-museum-kh'],
  chapters: [
    {
      id: 'performing-arts-music-theatre',
      number: 1,
      title: {
        en: 'Performing Arts: Royal Ballet, Sbek Thom, Lkhon Khol, and Pinpeat',
        km: 'សិល្បៈទស្សនីយភាព៖ របាំព្រះរាជទ្រព្យ ស្បែកធំ ល្ខោនខោល និងភ្លេងពិណពាទ្យ',
      },
      subtitle: {
        en: 'Over a thousand years of movement, shadow theatre, masked epic dance, and ceremonial music',
        km: 'ជាងមួយពាន់ឆ្នាំនៃក្បាច់របាំ ល្ខោនស្បែក ល្ខោនពាក់មុខ និងតន្ត្រីពិធីការ',
      },
      quickOverview: {
        en: 'Cambodia’s performing heritage unites sacred court choreography (Royal Ballet), monumental carved leather shadow theatre (Sbek Thom), all-male masked Reamker drama (Lkhon Khol), the percussion-and-oboe Pinpeat ensemble, and improvised Chapei Dang Veng storytelling.',
        km: 'សិល្បៈទស្សនីយភាពខ្មែររួមមាន របាំព្រះរាជទ្រព្យ ល្ខោនស្បែកធំ ល្ខោនខោលវត្តស្វាយអណ្តែត វង់ភ្លេងពិណពាទ្យ និងចាប៉ីដងវែង។',
      },
      sourceIds: ['unesco-ich-kh', 'bophana-center'],
      relatedFigureIds: ['chheng-phon'],
      relatedInscriptionIds: [],
      relatedEventIds: [],
      sections: [
        {
          id: 'unesco-performing-traditions',
          heading: {
            en: 'Living Traditions Reborn Across Generations',
            km: 'ប្រពៃណីរស់រវើកដែលបន្តវេនពីមួយជំនាន់ទៅមួយជំនាន់',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['unesco-ich-kh', 'bophana-center'],
          glossaryTermIds: ['apsara'],
          relatedLandmarkIds: ['royal-palace', 'angkor-wat'],
          relatedProvinceIds: ['phnom-penh', 'kandal', 'siem-reap'],
          paragraphs: [
            {
              en: 'Inscribed by UNESCO in 2008, the Royal Ballet of Cambodia (Robam Preah Reach Troap) traces its ceremonial lineage over a millennium to Angkorian temple dancers recorded in inscriptions and reliefs. Through over 4,500 codified hand gestures (kbach) evoking flowers, fruit, and celestial flight, dancers embody four classical roles—neang (woman), neay rong (man), yeak (giant), and sva (monkey)—accompanied by the shimmering bronze xylophones (roneat), gong circles (kong von), drums (sampho, skor thom), and quadruple-reed oboe (sralai) of the Pinpeat orchestra.',
              km: 'ចុះបញ្ជី UNESCO នៅឆ្នាំ ២០០៨ របាំព្រះរាជទ្រព្យមានប្រវត្តិជាងមួយពាន់ឆ្នាំតាំងពីសម័យអង្គរ។ តាមរយៈកាយវិការក្បាច់ដៃដ៏ល្វត់ល្វន់ជាង ៤.៥០០ ក្បាច់ អ្នករបាំសម្តែងតួអង្គសំខាន់បួនគឺ នាង នាយរោង យក្ស និងស្វា អមដោយវង់ភ្លេងពិណពាទ្យដែលមានរនាត គងវង់ សំភោរ ស្គរធំ និងស្រឡៃ។',
            },
            {
              en: 'Alongside court ballet flourish deeply rooted community traditions: Sbek Thom (large carved cowhide shadow puppets illuminating episodes of the Reamker before a flickering coconut-husk fire, inscribed UNESCO 2008); Lkhon Khol of Wat Svay Andet in Kandal Province (masked male dance-drama invoking village protection and rain, UNESCO 2018); Chapei Dang Veng (long-necked two-stringed lute accompanying witty moral and social improvisation, UNESCO 2016); and Kun Lbokator (Cambodia’s ancient martial art depicted on Angkor reliefs, UNESCO 2022). Following the devastating losses of artists during 1975–1979, surviving masters painstakingly reconstructed repertoires so youth today perform them across Cambodia.',
              km: 'ទន្ទឹមនឹងរបាំព្រះរាជទ្រព្យ មានសិល្បៈសហគមន៍ដ៏សម្បូរបែប៖ ល្ខោនស្បែកធំ (UNESCO ២០០៨) ល្ខោនខោលវត្តស្វាយអណ្តែតនៅខេត្តកណ្តាល (UNESCO ២០១៨) ចាប៉ីដងវែង (UNESCO ២០១៦) និងគុនល្បុក្កតោ (UNESCO ២០២២)។ បន្ទាប់ពីការបាត់បង់សិល្បករជាច្រើនក្នុងឆ្នាំ ១៩៧៥–១៩៧៩ ព្រឹទ្ធាចារ្យសិល្បៈដែលនៅរស់បានខិតខំផ្ទេរចំណេះដឹងដល់យុវជនជំនាន់ក្រោយរហូតមកដល់សព្វថ្ងៃ។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Cambodia holds seven UNESCO Intangible Cultural Heritage inscriptions spanning classical dance, shadow theatre, music, martial arts, and textiles.',
          km: 'កម្ពុជាមានបេតិកភណ្ឌវប្បធម៌អរូបី UNESCO ចំនួន ៧ រួមមានរបាំ ល្ខោន តន្ត្រី គុន និងវាយនភណ្ឌ។',
        },
      ],
    },
    {
      id: 'traditional-architecture-textiles-cuisine-literature',
      number: 2,
      title: {
        en: 'Traditional Khmer Houses, Textiles (Krama & Sampot), Cuisine & Literature',
        km: 'ផ្ទះប្រពៃណីខ្មែរ វាយនភណ្ឌ (ក្រមា និងសំពត់) ម្ហូបខ្មែរ និងអក្សរសាស្ត្រ',
      },
      subtitle: {
        en: 'Climate-smart stilt homes, Buddhist wats, silk ikat, kroeung aromatics, the Reamker, and Krom Ngoy',
        km: 'ផ្ទះឈើខ្ពស់ផុតពីដី វត្តអារាម សូត្រហូល គ្រឿងបុក រាមកេរ្តិ៍ និងកវីក្រមង៉ុយ',
      },
      quickOverview: {
        en: 'Traditional Khmer wooden stilt houses (Pteah Roong, Pteah Kantaing, Pteah Peth) adapt naturally to monsoon floods and heat; silk Sampot Hol and the UNESCO-listed Krama embody textile mastery; Khmer cuisine balances freshwater prahok and fresh kroeung herbs; and classical literature stretches from the Reamker to Krom Ngoy.',
        km: 'ផ្ទះឈើប្រពៃណីខ្មែរ (ផ្ទះរោង ផ្ទះកន្តាំង ផ្ទះប៉ិត) សម្របខ្លួនយ៉ាងឆ្លាតវៃតាមអាកាសធាតុមូសុង; សំពត់ហូល និងក្រមា (UNESCO ២០២៤) បង្ហាញស្នាដៃតម្បាញ; ម្ហូបខ្មែរមានតុល្យភាពរសជាតិគ្រឿងបុកនិងប្រហុក; និងអក្សរសាស្ត្រពីរាមកេរ្តិ៍ដល់ក្រមង៉ុយ។',
      },
      sourceIds: ['unesco-ich-kh', 'yosothor', 'cks-khmer-studies'],
      relatedFigureIds: ['krom-ngoy', 'vann-molyvann', 'ang-duong'],
      relatedInscriptionIds: [],
      relatedEventIds: [],
      sections: [
        {
          id: 'vernacular-houses-and-wats',
          heading: {
            en: 'Vernacular Architecture: Timber Stilt Homes and Pagodas',
            km: 'ស្ថាបត្យកម្មប្រពៃណី៖ ផ្ទះឈើខ្ពស់ផុតពីដី និងវត្តអារាម',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['yosothor', 'cks-khmer-studies'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['royal-palace', 'silver-pagoda'],
          relatedProvinceIds: ['battambang', 'kandal', 'takeo', 'phnom-penh'],
          paragraphs: [
            {
              en: 'Traditional Khmer houses (Pteah Khmer) represent centuries of ecological design. Built from durable hardwood joinery without metal nails and elevated 2 to 3 meters on timber stilts above annual floodwaters, the shaded under-house space (krom pteah) serves as a breezy daytime living room, weaving workshop, and shelter for tools. Distinctive roof forms—including the steep-gabled Pteah Roong Daol, hip-roofed Pteah Peth, and double-roofed Pteah Kantaing—shed heavy tropical rains rapidly while louvered timber shutters promote natural airflow. Beside village homes rises the Theravada pagoda (wat), whose central ordination hall (vihear) features multi-tiered sweeping ceramic-tiled roofs, gable finials (chofa), and interior murals depicting the life of the Buddha and the Reamker.',
              km: 'ផ្ទះប្រពៃណីខ្មែរគឺជាស្នាដៃរចនាសម្របតាមបរិស្ថានអស់រាប់សតវត្ស។ សង់ពីឈើរឹងដោយប្រើប្រដាប់ចំណងឈើខ្ពស់ផុតពីដី ២ ទៅ ៣ ម៉ែត្រលើសកម្រិតទឹកជំនន់ ទីធ្លាក្រោមផ្ទះត្រជាក់សម្រាប់សម្រាក ត្បាញក្រណាត់ និងដាក់ឧបករណ៍។ ប្រភេទដំបូលសំខាន់ៗដូចជា ផ្ទះរោងដោល ផ្ទះប៉ិត និងផ្ទះកន្តាំង ជួយបង្ហូរទឹកភ្លៀងយ៉ាងលឿន និងផ្តល់ខ្យល់ចេញចូលធម្មជាតិ។ ក្បែរភូមិមានវត្តពុទ្ធសាសនា ដែលព្រះវិហារមានដំបូលប្រក់ក្បឿងច្រើនជាន់ និងគំនូរពុទ្ធប្រវត្តិ និងរឿងរាមកេរ្តិ៍។',
            },
          ],
        },
        {
          id: 'textiles-cuisine-literature',
          heading: {
            en: 'Krama, Silk Weaving, Culinary Balance, and Literary Heritage',
            km: 'ក្រមា សូត្រហូល តុល្យភាពម្ហូបខ្មែរ និងមរតកអក្សរសាស្ត្រ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['unesco-ich-kh', 'yosothor'],
          glossaryTermIds: [],
          relatedLandmarkIds: [],
          relatedProvinceIds: ['takeo', 'kandal', 'kampot', 'siem-reap'],
          paragraphs: [
            {
              en: 'In December 2024, UNESCO inscribed "Cultural practices and expressions linked to Krama, a traditional woven textile in Cambodia" on the Intangible Cultural Heritage List. Woven in cotton or golden Cambodian silk in checkered patterns, the Krama serves effortlessly as scarf, sunshade, baby sling, belt, and ceremonial gift from birth to funeral. Alongside Krama, master weavers in Takeo and Koh Dach (Kandal) preserve complex tie-dyed silk ikat (Sampot Hol) and ceremonial brocade (Sampot Chang Kben).',
              km: 'នៅខែធ្នូ ឆ្នាំ ២០២៤ អង្គការ UNESCO បានចុះបញ្ជី «ក្រមាខ្មែរ» ក្នុងបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ។ ត្បាញពីកប្បាស ឬសូត្រមាសខ្មែរជាក្រឡា ក្រមាមានប្រយោជន៍រាប់មិនអស់ក្នុងជីវភាពប្រចាំថ្ងៃ និងពិធីប្រពៃណី។ ទន្ទឹមនឹងក្រមា ជាងតម្បាញនៅខេត្តតាកែវ និងកោះដាច់ (កណ្តាល) ថែរក្សាស្នាដៃតម្បាញសំពត់ហូល និងសំពត់ចងក្បិនយ៉ាងល្អវិចិត្រ។',
            },
            {
              en: 'Khmer cuisine reflects Cambodia’s riverine abundance and subtle aromatic balance rather than extreme chili heat. Its foundation is kroeung—a fragrant mortar-pounded paste of lemongrass, galangal, kaffir lime zest, turmeric, shallots, and garlic—paired with fermented freshwater fish paste (prahok) and palm sugar (skor tnot) in beloved dishes such as Amok Trey, Samlor Korko, and Nom Banh Chok, accented by Kampot’s Geographical Indication (GI) pepper. In literature, Cambodia’s intellectual life ranges from the classical Reamker epic and palm-leaf Jatakas to the beloved early 20th-century bard Krom Ngoy (1865–1936), who accompanied himself on the single-stringed sadev (khsae diev) while composing Chbab Lboek Thmei and Chbab Ker Kal (1922) to teach ethics, literacy, and resilience.',
              km: 'ម្ហូបអាហារខ្មែរឆ្លុះបញ្ចាំងពីភាពសម្បូរបែបនៃទន្លេ និងតុល្យភាពគ្រឿងទេសក្រអូបដូចជា «គ្រឿងបុក» (គល់ស្លឹកគ្រៃ រំដេង សំបកក្រូចសើច រមៀត ខ្ទឹម) ផ្សំជាមួយប្រហុក និងស្ករត្នោត ក្នុងមុខម្ហូបដូចជា អាម៉ុកត្រី សម្លកកូរ និងនំបញ្ចុក អមដោយម្រេចកំពត GI។ ផ្នែកអក្សរសាស្ត្រ មានចាប់ពីរឿងរាមកេរ្តិ៍ រហូតដល់កវី ក្រមង៉ុយ (១៨៦៥–១៩៣៦) ដែលលេងខ្សែដៀវអមដោយកំណាព្យអប់រំ ច្បាប់ល្បើកថ្មី និងច្បាប់កេរកាលថ្មី (១៩២២)។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Krama was inscribed on UNESCO’s Intangible Cultural Heritage List in December 2024.',
          km: 'ក្រមាខ្មែរត្រូវបានចុះបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបី UNESCO នៅខែធ្នូ ឆ្នាំ ២០២៤។',
        },
        {
          en: 'Krom Ngoy (1865–1936) composed Chbab Lboek Thmei and Chbab Ker Kal accompanied by the single-stringed khsae diev (sadev).',
          km: 'កវី ក្រមង៉ុយ (១៨៦៥–១៩៣៦) និពន្ធច្បាប់ល្បើកថ្មី និងច្បាប់កេរកាលថ្មី អមដោយឧបករណ៍ភ្លេងខ្សែដៀវ (សាដៀវ)។',
        },
      ],
    },
  ],
};
