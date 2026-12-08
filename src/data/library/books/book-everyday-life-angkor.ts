import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_EVERYDAY_LIFE_ANGKOR: DigitalBook = {
  id: 'book-everyday-life-angkor',
  bookNumber: 'Social History',
  collectionId: 'everyday-life-society',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Everyday Life in Ancient Angkor: Markets, Homes & Zhou Daguan’s Account',
    km: 'ជីវភាពប្រចាំថ្ងៃនៅអង្គរបុរាណ៖ ទីផ្សារ លំនៅឋាន និងកំណត់ត្រាជីវ តាក្វាន់',
  },
  subtitle: {
    en: 'How ordinary Cambodians lived, farmed, traded, dressed, and celebrated in 13th-century Angkor—combining eyewitness texts, Bayon reliefs, and archaeology',
    km: 'របៀបរស់នៅ កសិកម្ម ពាណិជ្ជកម្ម សម្លៀកបំពាក់ និងពិធីបុណ្យរបស់ប្រជាជនអង្គរនាសតវត្សទី ១៣ ផ្អែកលើកំណត់ត្រា ចម្លាក់បាយ័ន និងបុរាណវិទ្យា',
  },
  introduction: {
    en: 'Monumental stone temples and Sanskrit inscriptions celebrate kings and gods, yet tell us far less about the hundreds of thousands of farmers, weavers, boatmen, market women, artisans, and monks who sustained the Khmer Empire. Our richest window into daily life comes from pairing three independent sources: the remarkable 1296–1297 eyewitness memoir of Yuan Chinese diplomat Zhou Daguan (A Record of Cambodia, translated directly from Classical Chinese by Peter Harris), the vivid genre scenes carved along the outer galleries of the Bayon temple, and modern household excavations across Angkor Thom.',
    km: 'ប្រាសាទថ្ម និងសិលាចារឹកសំស្ក្រឹតភាគច្រើនសរសើរព្រះមហាក្សត្រ និងទេពនិករ ប៉ុន្តែមិនសូវរៀបរាប់ពីជីវភាពរបស់កសិករ អ្នកត្បាញ អ្នកចែវទូក ស្ត្រីលក់ដូរ សិប្បករ និងព្រះសង្ឃរាប់សែននាក់ដែលទ្រទ្រង់អាណាចក្រឡើយ។ បង្អួចដ៏មានតម្លៃបំផុតដើម្បីយល់ពីជីវភាពប្រចាំថ្ងៃគឺការផ្គួបផ្សំប្រភពបី៖ កំណត់ត្រាសាក្សីផ្ទាល់ភ្នែកឆ្នាំ ១២៩៦–១២៩៧ របស់បេសកទូតចិន ជីវ តាក្វាន់ ចម្លាក់ជីវភាពប្រជាជនលើជញ្ជាំងប្រាសាទបាយ័ន និងកំណាយបុរាណវិទ្យាទីលំនៅក្នុងអង្គរធំ។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'bayon' },
  coverAccent: '#4a6042',
  periodIds: ['bayon-late-angkor'],
  relatedProvinceIds: ['siem-reap'],
  relatedLandmarkIds: ['bayon', 'angkor-thom', 'angkor-wat'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['zhou-daguan-harris', 'apsara-authority', 'gap-lidar-evans', 'efeo-khmer-history'],
  chapters: [
    {
      id: 'zhou-daguan-eyewitness-perspective',
      number: 1,
      title: {
        en: 'Zhou Daguan in Angkor Thom (1296–1297): Reading an Eyewitness Critically',
        km: 'ជីវ តាក្វាន់ នៅអង្គរធំ (១២៩៦–១២៩៧)៖ ការអានកំណត់ត្រាសាក្សីដោយការពិចារណា',
      },
      subtitle: {
        en: 'What the Chinese diplomat saw—and how historians account for his outsider perspective',
        km: 'អ្វីដែលបេសកទូតចិនបានឃើញ និងការយល់ដឹងពីដែនកំណត់នៃទស្សនៈអ្នកខាងក្រៅ',
      },
      quickOverview: {
        en: 'Sent by Yuan emperor Temür Khan, Zhou Daguan spent eleven months in Angkor Thom (1296–1297) documenting palaces, markets, farming, and customs. Historians value his unique detail while carefully noting his Chinese Confucian cultural biases and limited access to private Khmer religious life.',
        km: 'បញ្ជូនដោយអធិរាជរាជវង្សយួន លោក ជីវ តាក្វាន់ បានស្នាក់នៅអង្គរធំរយៈពេល ១១ ខែ (១២៩៦–១២៩៧) កត់ត្រាពីព្រះបរមរាជវាំង ទីផ្សារ កសិកម្ម និងទំនៀមទម្លាប់ ខណៈអ្នកប្រវត្តិសាស្ត្រពិចារណាដោយប្រុងប្រយ័ត្ននូវដែនកំណត់នៃទស្សនៈអ្នកខាងក្រៅរបស់គាត់។',
      },
      mapFocus: {
        label: { en: 'Angkor Thom Royal City & Bayon', km: 'ទីក្រុងអង្គរធំ និងប្រាសាទបាយ័ន' },
        coordinates: [103.859, 13.441],
        zoom: 13.5,
        provinceId: 'siem-reap',
        landmarkId: 'bayon',
      },
      sourceIds: ['zhou-daguan-harris', 'efeo-khmer-history'],
      relatedFigureIds: ['zhou-daguan', 'jayavarman-vii'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1296-zhou-daguan'],
      sections: [
        {
          id: 'zhou-context-and-limitations',
          heading: {
            en: 'A Priceless Window—With Clear Historical Limitations',
            km: 'ឯកសារដ៏មានតម្លៃ និងការយល់ដឹងពីដែនកំណត់ប្រវត្តិសាស្ត្រ',
          },
          evidenceLevel: 'established-evidence',
          uncertaintyNote: {
            en: 'Zhou Daguan wrote as a Yuan Chinese official unfamiliar with Sanskrit/Pali theology and fluent Khmer. He occasionally misidentified local religious groups (e.g., calling Shaivite ascetics "Daoists") and viewed tropical dress and upland ethnic communities through Chinese imperial stereotypes.',
            km: 'ជីវ តាក្វាន់ សរសេរក្នុងនាមមន្ត្រីចិនរាជវង្សយួនដែលមិនចេះភាសាខ្មែរជ្រៅជ្រះ និងមិនយល់ច្បាស់ពីសាសនាសំស្ក្រឹត-បាលី ដូច្នេះពេលខ្លះគាត់ប្រើពាក្យចិនមកហៅក្រុមសាសនាខ្មែរ ហើយមើលទំនៀមទម្លាប់ខ្មែរតាមក្រសែភ្នែកវប្បធម៌ចិន។',
          },
          sourceIds: ['zhou-daguan-harris'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['bayon', 'angkor-thom'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Between August 1296 and July 1297, a young diplomat named Zhou Daguan accompanied a Yuan Dynasty mission from Wenzhou in eastern China to the Khmer capital of Angkor Thom during the reign of King Indravarman III. Upon returning home, he composed Zhenla Fengtu Ji (A Record of Cambodia: The Land and Its People), organized into 40 vivid thematic chapters. Because Angkor’s own palm-leaf books perished in the tropical climate, Zhou’s memoir is the sole surviving contemporary eyewitness portrait of Angkor as a living city.',
              km: 'ចន្លោះខែសីហា ឆ្នាំ ១២៩៦ ដល់ខែកក្កដា ឆ្នាំ ១២៩៧ បេសកទូតវ័យក្មេងចិនឈ្មោះ ជីវ តាក្វាន់ បានធ្វើដំណើរមកកាន់រាជធានីអង្គរធំក្នុងរជ្ជកាលព្រះបាទឥន្ទ្រវរ្ម័នទី៣។ ក្រោយត្រឡប់ទៅវិញ គាត់បាននិពន្ធសៀវភៅ «ប្រពៃណីអ្នកស្រុកចេនឡា» ដែលមាន ៤០ ជំពូកខ្លីៗ។ ដោយសារសាស្ត្រាស្លឹករឹតសម័យអង្គរត្រូវខូចខាតអស់តាមអាកាសធាតុត្រូពិក កំណត់ត្រារបស់ ជីវ តាក្វាន់ គឺជាឯកសារសាក្សីផ្ទាល់ភ្នែកតែមួយគត់ដែលនៅសេសសល់អំពីជីវភាពក្នុងទីក្រុងអង្គរ។',
            },
            {
              en: 'Modern historians using Peter Harris’s direct Classical Chinese translation (2007) cross-check every observation Zhou made against archaeology and temple carvings. Where his descriptions align closely with Bayon reliefs and excavations—such as daily markets, wooden stilt housing, rice cultivation, and river boats—we gain extraordinary concrete detail. Where he reflects Yuan cultural bias or secondhand gossip, scholars carefully separate eyewitness fact from diplomatic assumption.',
              km: 'អ្នកប្រវត្តិសាស្ត្រទំនើបដែលប្រើការបកប្រែផ្ទាល់ពីភាសាចិនបុរាណរបស់ ភីធើ ហារីស (Peter Harris ឆ្នាំ ២០០៧) តែងផ្ទៀងផ្ទាត់ព័ត៌មានរបស់ ជីវ តាក្វាន់ ជាមួយចម្លាក់ប្រាសាទបាយ័ន និងកំណាយបុរាណវិទ្យា ដើម្បីបែងចែកយ៉ាងច្បាស់រវាងការសង្កេតផ្ទាល់ភ្នែក និងការសន្មតតាមវប្បធម៌ចិន។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Zhou Daguan lived in Angkor Thom for eleven months (1296–1297) and authored the only surviving eyewitness account of daily life.',
          km: 'ជីវ តាក្វាន់ រស់នៅអង្គរធំ ១១ ខែ (១២៩៦–១២៩៧) និងសរសេរកំណត់ត្រាសាក្សីផ្ទាល់ភ្នែកតែមួយគត់ដែលនៅសេសសល់។',
        },
      ],
    },
    {
      id: 'homes-markets-agriculture-crafts',
      number: 2,
      title: {
        en: 'Homes, Markets, Food, Dress, and Crafts in the Living City',
        km: 'លំនៅឋាន ទីផ្សារ អាហារ សម្លៀកបំពាក់ និងសិប្បកម្មក្នុងទីក្រុងរស់រវើក',
      },
      subtitle: {
        en: 'Women-led morning markets, stilt houses, Bayon kitchen reliefs, and multi-harvest rice farming',
        km: 'ទីផ្សារពេលព្រឹកដឹកនាំដោយស្ត្រី ផ្ទះខ្ពស់ផុតពីដី ចម្លាក់ចុងភៅនៅបាយ័ន និងការដាំស្រូវច្រើនរដូវ',
      },
      quickOverview: {
        en: 'Ordinary Angkorians lived in elevated timber-and-bamboo stilt houses surrounded by fruit gardens and ponds. Morning markets were run almost entirely by women trading rice, fish, textiles, and imported Chinese ceramics; Bayon reliefs corroborate scenes of cooking, boat-building, cockfighting, and street festivals.',
        km: 'ប្រជាជនអង្គររស់នៅក្នុងផ្ទះឈើ និងឫស្សីខ្ពស់ផុតពីដីព័ទ្ធដោយសួនដំណាំ និងស្រះទឹក។ ទីផ្សារពេលព្រឹកដឹកនាំស្ទើរតែទាំងស្រុងដោយស្ត្រី ហើយចម្លាក់ប្រាសាទបាយ័នបង្ហាញពីការដាំស្ល ការសង់ទូក ការជល់មាន់ និងពិធីបុណ្យយ៉ាងរស់រវើក។',
      },
      sourceIds: ['zhou-daguan-harris', 'apsara-authority', 'gap-lidar-evans'],
      relatedFigureIds: ['zhou-daguan'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1296-zhou-daguan'],
      sections: [
        {
          id: 'housing-dress-food',
          heading: {
            en: 'Houses, Clothing, and Tropical Daily Rhythm',
            km: 'ផ្ទះសម្បែង សម្លៀកបំពាក់ និងរបៀបរស់នៅតាមអាកាសធាតុត្រូពិក',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['zhou-daguan-harris', 'gap-lidar-evans'],
          glossaryTermIds: ['bas-relief'],
          relatedLandmarkIds: ['bayon', 'angkor-thom'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Stone belonged to the gods; timber belonged to humanity. Recent LiDAR and archaeological excavations inside Angkor Thom confirm Zhou Daguan’s observation that residential neighborhoods were laid out on regular earthen house-mounds paired with neighborhood ponds (trapeang). While the royal palace and elite pavilions used glazed ceramic or lead roof tiles, ordinary families lived in airy wooden and bamboo houses raised on stilts above monsoon waters and roofed with palm thatch—a vernacular design still visible across rural Cambodia today.',
              km: 'ថ្មគឺសម្រាប់ទេពនិករ រីឯឈើគឺសម្រាប់មនុស្ស។ ការស្កេន LiDAR និងកំណាយក្នុងអង្គរធំបញ្ជាក់ការសង្កេតរបស់ ជីវ តាក្វាន់ ថា សង្កាត់ប្រជាជនត្រូវបានរៀបចំលើទួលដីជាក្រឡាដែលមានត្រពាំងទឹកប្រចាំភូមិ។ ខណៈព្រះបរមរាជវាំង និងផ្ទះមន្ត្រីប្រើក្បឿង ប្រជាជនសាមញ្ញរស់នៅក្នុងផ្ទះឈើ និងឫស្សីខ្ពស់ផុតពីដីប្រក់ស្លឹក ដែលជារចនាបថផ្ទះប្រពៃណីខ្មែរនៅបន្តរហូតសព្វថ្ងៃ។',
            },
            {
              en: 'In Cambodia’s tropical heat, daily dress was practical and expressive of social rank: both men and women wrapped a woven cloth (sampot) around the waist, going barefoot and bare-shouldered in everyday life, while nobles and royalty wore intricate imported silks, gold armlets, and jeweled belts. Daily bathing in rivers and ponds was universal. Staple meals revolved around steamed rice, freshwater fish from the Tonle Sap, fermented fish paste (early precursors of prahok), tropical fruits (bananas, jackfruit, sugarcane, lychees), tamarind, and spices—scenes directly illustrated on the outer south gallery of the Bayon, where stone carvers depicted women skewering fish over charcoal braziers, boiling rice in earthen pots, and tending pigs.',
              km: 'ដោយសារអាកាសធាតុក្តៅ ទាំងបុរស និងស្ត្រីសាមញ្ញស្លៀកសំពត់ជុំវិញចង្កេះ ដើរជើងទទេ រីឯមន្ត្រី និងរាជវង្សប្រើសូត្រល្អ និងគ្រឿងអលង្ការមាស។ ការងូតទឹកក្នុងទន្លេ និងស្រះជាទម្លាប់ប្រចាំថ្ងៃ។ អាហារសំខាន់គឺបាយ ត្រីទឹកសាបពីបឹងទន្លេសាប គ្រឿងប្រហុក-ផ្អក និងផ្លែឈើត្រូពិក ដូចមានឆ្លាក់យ៉ាងរស់រវើកលើជញ្ជាំងភាគខាងត្បូងនៃប្រាសាទបាយ័ន ដែលបង្ហាញស្ត្រីអាំងត្រី ដាំបាយឆ្នាំងដី និងចិញ្ចឹមជ្រូក។',
            },
          ],
        },
        {
          id: 'women-markets-religion',
          heading: {
            en: 'Women-Led Markets, Religion, and Social Structure',
            km: 'ទីផ្សារដឹកនាំដោយស្ត្រី សាសនា និងរចនាសម្ព័ន្ធសង្គម',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['zhou-daguan-harris', 'efeo-khmer-history'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['bayon'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'One of Zhou Daguan’s most striking observations concerns the central economic role of Khmer women. Morning markets opened at dawn and closed around midday; there were no permanent shopfronts—instead, women laid woven mats on the ground to barter rice, grain, fish, and Chinese goods (celadon porcelain, paper, tinware, lacquer, combs), using rice and cloth for small purchases and silver or gold for major transactions. Zhou remarked explicitly that foreign merchants arriving in Angkor immediately sought Khmer wives because local women managed commerce with exceptional skill.',
              km: 'ការសង្កេតដ៏លេចធ្លោបំផុតមួយរបស់ ជីវ តាក្វាន់ គឺតួនាទីសេដ្ឋកិច្ចដ៏សំខាន់របស់ស្ត្រីខ្មែរ។ ទីផ្សារពេលព្រឹកបើកពីព្រលឹមដល់ថ្ងៃត្រង់ ដោយគ្មានតូបអចិន្ត្រៃយ៍ទេ គឺស្ត្រីក្រាលកន្ទេលលើដីដោះដូរអង្ករ ត្រី ក្រណាត់ និងទំនិញចិន (កុលាលភាជន៍ ក្រដាស សំណប៉ាហាំង) ដោយប្រើអង្ករ និងក្រណាត់សម្រាប់ទំនិញតូចៗ និងប្រាក់-មាសសម្រាប់ទំនិញធំៗ។ ជីវ តាក្វាន់ កត់សម្គាល់ថាឈ្មួញបរទេសចូលចិត្តរៀបការជាមួយស្ត្រីខ្មែរ ព្រោះស្ត្រីខ្មែរពូកែជួញដូរណាស់។',
            },
            {
              en: 'By 1296, Zhou documented three religious traditions coexisting visibly in Angkor Thom: Brahmin court specialists (pan-chi), Hindu ascetics, and—already widespread among ordinary citizens—yellow-robed Theravada Buddhist monks (chao-chu) who walked barefoot receiving alms and taught children in modest temple halls. Society was stratified, including bonded household servants and captives (kñum in Old Khmer inscriptions, encompassing varied tiers from temple artisans to unfree domestic laborers), yet bound together by shared seasonal festivals—especially the lively fourth-month (New Year) celebrations, boat races, fireworks, and communal water rituals depicted on Angkor’s temple reliefs.',
              km: 'នៅឆ្នាំ ១២៩៦ ជីវ តាក្វាន់ កត់ត្រាពីសាសនាបីរស់នៅរួមគ្នាក្នុងអង្គរធំ រួមទាំងព្រះសង្ឃពុទ្ធសាសនាថេរវាទស្លៀកស្បង់ពណ៌លឿងដែលដើរបិណ្ឌបាត និងបង្រៀនក្មេងៗ។ សង្គមមានឋានានុក្រម រួមទាំងប្រព័ន្ធអ្នកបម្រើ (ខ្ញុំ) ច្រើនកម្រិតតាមសិលាចារឹកខ្មែរបុរាណ ប៉ុន្តែត្រូវបានភ្ជាប់គ្នាដោយពិធីបុណ្យប្រចាំឆ្នាំដូចជាបុណ្យចូលឆ្នាំ និងការប្រណាំងទូកដូចមានឆ្លាក់លើប្រាសាទបាយ័ន។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Khmer women managed Angkor’s daily morning markets, bartering agricultural surplus and imported Chinese ceramics.',
          km: 'ស្ត្រីខ្មែរជាអ្នកគ្រប់គ្រងទីផ្សារពេលព្រឹកនៅអង្គរ ដោយដោះដូរកសិផល និងទំនិញនាំចូល។',
        },
        {
          en: 'By 1296, Theravada Buddhist monks were already deeply rooted in everyday urban life alongside court Brahmins.',
          km: 'ត្រឹមឆ្នាំ ១២៩៦ ព្រះសង្ឃពុទ្ធសាសនាថេរវាទបានចាក់ឫសជ្រៅក្នុងជីវភាពប្រជាជនអង្គររួចហើយ។',
        },
      ],
    },
  ],
};
