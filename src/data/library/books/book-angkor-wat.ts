import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_ANGKOR_WAT: DigitalBook = {
  id: 'book-angkor-wat',
  bookNumber: 'Flagship Monograph',
  collectionId: 'temples-architecture',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Angkor Wat: Cosmology, Engineering, Bas-Reliefs & Living Heritage',
    km: 'ប្រាសាទអង្គរវត្ត៖ លោកម្យូហ៍វិទ្យា វិស្វកម្ម ចម្លាក់លៀន និងបេតិកភណ្ឌរស់រវើក',
  },
  subtitle: {
    en: 'A comprehensive 5-chapter digital book exploring the world’s largest religious monument from Suryavarman II to modern UNESCO conservation',
    km: 'សៀវភៅឌីជីថល ៥ ជំពូកដ៏លម្អិតស្តីពីបូជនីយដ្ឋានសាសនាធំជាងគេបំផុតលើពិភពលោក ពីព្រះបាទសូរ្យវរ្ម័នទី២ ដល់ការអភិរក្ស UNESCO បច្ចុប្បន្ន',
  },
  introduction: {
    en: 'Covering 162.6 hectares within its outer moat, Angkor Wat (originally named Vrah Vishnuloka, "the Sacred Abode of Vishnu") is the supreme architectural expression of classical Khmer civilization and the enduring emblem of the Kingdom of Cambodia. Commissioned in the first half of the twelfth century by King Suryavarman II, Angkor Wat fused three centuries of Khmer temple-mountain architecture, hydraulic engineering, astronomical alignment, and epic narrative sculpture into a single harmonious stone universe—and unlike most classical temples, it remained a living center of Theravada Buddhist devotion through every subsequent century.',
    km: 'គ្របដណ្តប់លើផ្ទៃដី ១៦២,៦ ហិកតា រួមទាំងគូទឹកខាងក្រៅ ប្រាសាទអង្គរវត្ត (ឈ្មោះដើម «ព្រះវិស្ណុលោក») គឺជាស្នាដៃស្ថាបត្យកម្មដ៏កំពូលនៃអរិយធម៌ខ្មែរសម័យបុរាណ និងជានិមិត្តរូបដ៏អមតៈនៃព្រះរាជាណាចក្រកម្ពុជា។ ស្ថាបនាឡើងនៅពាក់កណ្តាលទីមួយនៃសតវត្សទី ១២ ដោយព្រះបាទសូរ្យវរ្ម័នទី២ អង្គរវត្តបានផ្សំបញ្ចូលគ្នានូវបទពិសោធន៍ស្ថាបត្យកម្មប្រាសាទភ្នំ វិស្វកម្មធារាសាស្ត្រ តារាសាស្ត្រ និងសិល្បៈចម្លាក់រយៈពេលបីសតវត្សឱ្យទៅជាចក្រវាឡថ្មដ៏ល្អឥតខ្ចោះ ហើយខុសពីប្រាសាទបុរាណភាគច្រើន អង្គរវត្តបានបន្តជាមជ្ឈមណ្ឌលព្រះពុទ្ធសាសនាថេរវាទដ៏រស់រវើករហូតមកដល់សព្វថ្ងៃ។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'angkor-wat' },
  coverAccent: '#7b542f',
  periodIds: ['classical-angkor', 'post-angkor', 'modern-cambodia'],
  relatedProvinceIds: ['siem-reap'],
  relatedLandmarkIds: ['angkor-wat', 'phnom-kulen', 'west-baray'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['unesco-angkor', 'apsara-authority', 'uchida-shimoda-quarries', 'gap-lidar-evans', 'cik-efeo', 'efeo-khmer-history'],
  chapters: [
    {
      id: 'aw-origins-and-suryavarman-ii',
      number: 1,
      title: {
        en: 'Cambodia Before 1113 and King Suryavarman II',
        km: 'កម្ពុជាមុនឆ្នាំ ១១១៣ និងព្រះបាទសូរ្យវរ្ម័នទី២',
      },
      subtitle: {
        en: 'Dynastic reunification, Vaishnava state theology, and the royal vision of Vrah Vishnuloka',
        km: 'ការបង្រួបបង្រួមរាជវង្ស ទស្សនវិជ្ជាព្រះវិស្ណុនិយម និងព្រះរាជចក្ខុវិស័យនៃព្រះវិស្ណុលោក',
      },
      quickOverview: {
        en: 'After decades of royal division in the late 11th century, young Prince Suryavarman II reunited the Khmer Empire in 1113 CE, renewed diplomatic relations with Song China, and consecrated his reign by building Angkor Wat as a monumental temple dedicated to Vishnu.',
        km: 'បន្ទាប់ពីការបែកបាក់រាជវង្សនៅចុងសតវត្សទី ១១ ព្រះបាទសូរ្យវរ្ម័នទី២ បានបង្រួបបង្រួមអាណាចក្រខ្មែរឡើងវិញនៅឆ្នាំ ១១១៣ ភ្ជាប់ទំនាក់ទំនងការទូតជាមួយរាជវង្សសុង និងកសាងអង្គរវត្តឧទ្ទិសដល់ព្រះវិស្ណុ។',
      },
      mapFocus: {
        label: { en: 'Angkor Wat Temple Complex, Siem Reap', km: 'ប្រាសាទអង្គរវត្ត ខេត្តសៀមរាប' },
        coordinates: [103.867, 13.4125],
        zoom: 14.5,
        provinceId: 'siem-reap',
        landmarkId: 'angkor-wat',
      },
      sourceIds: ['unesco-angkor', 'apsara-authority', 'efeo-khmer-history'],
      relatedFigureIds: ['suryavarman-ii'],
      relatedInscriptionIds: ['k-300'],
      relatedEventIds: ['evt-1113-angkor-wat'],
      sections: [
        {
          id: 'aw-historical-setting',
          heading: {
            en: 'Reuniting the Realm and Choosing Vishnu',
            km: 'ការបង្រួបបង្រួមអាណាចក្រ និងការឧទ្ទិសដល់ព្រះវិស្ណុ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['efeo-khmer-history', 'unesco-angkor'],
          glossaryTermIds: ['prasat'],
          relatedLandmarkIds: ['angkor-wat'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'At the dawn of the twelfth century, the Khmer Empire had been fractured between rival royal courts—one descended from the Mahidharapura lineage of the Mun River valley and another centered at Angkor. According to Sanskrit inscriptions, a bold young prince from the Mahidharapura line defeated his great-uncle Dharanindravarman I in battle—reportedly leaping onto the rival king’s war elephant—and reunited the kingdom as King Suryavarman II ("Shielded by the Sun") in 1113 CE. He was consecrated by the venerable royal chaplain Divakarapandita, who had served three preceding kings.',
              km: 'នៅដើមសតវត្សទី ១២ អាណាចក្រខ្មែរមានការបែកបាក់រវាងសាខារាជវង្សពីរ។ យោងតាមសិលាចារឹកសំស្ក្រឹត ព្រះអង្គម្ចាស់វ័យក្មេងមួយអង្គនៃរាជវង្សមហីធរបុរៈ បានបង្រួបបង្រួមរាជបល្ល័ង្កឡើងវិញ ហើយឡើងសោយរាជ្យជាព្រះបាទសូរ្យវរ្ម័នទី២ នៅឆ្នាំ ១១១៣ ដោយមានព្រាហ្មណ៍ទិវាករបណ្ឌិតជាអ្នកប្រារព្ធពិធីរាជាភិសេក។',
            },
            {
              en: 'Most earlier Angkorian state temples—Bakong, Phnom Bakheng, Pre Rup, and Baphuon—had been dedicated to Shiva. Suryavarman II made a profound theological choice: he dedicated his state temple to Vishnu, the Hindu deity of cosmic order, preservation, and protection. The temple’s posthumous name, Vrah Vishnuloka ("Sacred Abode of Vishnu"), matches Suryavarman II’s own posthumous royal title, Paramavishnuloka ("He who has gone to the Supreme World of Vishnu"). Scholars therefore widely interpret Angkor Wat as serving both as the king’s living state sanctuary and as his royal funerary monument.',
              km: 'ប្រាសាទរាជ្យអង្គរភាគច្រើនពីមុនដូចជា បាគង ភ្នំបាខែង ប្រែរូប និងបាពួន ត្រូវបានឧទ្ទិសដល់ព្រះសិវៈ។ ព្រះបាទសូរ្យវរ្ម័នទី២ បានធ្វើការសម្រេចចិត្តផ្នែកសាសនាដ៏សំខាន់មួយ ដោយឧទ្ទិសប្រាសាទរាជ្យរបស់ព្រះអង្គដល់ព្រះវិស្ណុ ដែលជាទេពនៃការថែរក្សា និងសណ្តាប់ធ្នាប់ចក្រវាឡ។ ឈ្មោះបុរាណនៃប្រាសាទគឺ «ព្រះវិស្ណុលោក» ត្រូវគ្នានឹងព្រះបរមមរណនាមរបស់ព្រះបាទសូរ្យវរ្ម័នទី២ គឺ «បរមវិស្ណុលោក» ដែលនាំឱ្យអ្នកប្រាជ្ញជាច្រើនសន្និដ្ឋានថាអង្គរវត្តមានតួនាទីទាំងជាប្រាសាទរាជ្យ និងជាប្រាសាទសម្រាប់តម្កល់ព្រះបរមអដ្ឋិធាតុ។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Suryavarman II reunited the Khmer Empire in 1113 CE and dedicated Angkor Wat (Vrah Vishnuloka) to Vishnu.',
          km: 'ព្រះបាទសូរ្យវរ្ម័នទី២ បង្រួបបង្រួមអាណាចក្រនៅឆ្នាំ ១១១៣ និងឧទ្ទិសអង្គរវត្ត (ព្រះវិស្ណុលោក) ដល់ព្រះវិស្ណុ។',
        },
      ],
    },
    {
      id: 'aw-quarries-canals-engineering',
      number: 2,
      title: {
        en: 'Sandstone Quarrying, Canals, and Foundation Engineering',
        km: 'ការកាត់ថ្មភក់ ព្រែកជីកដឹកជញ្ជូន និងវិស្វកម្មគ្រឹះប្រាសាទ',
      },
      subtitle: {
        en: 'Five million tons of sandstone, Uchida & Shimoda’s 34 km canal network, and how the moat stabilizes the monument',
        km: 'ថ្មភក់ប្រមាណប្រាំលានតោន បណ្តាញព្រែកជីក ៣៤ គីឡូម៉ែត្រ និងតួនាទីគូទឹកក្នុងការទប់លំនឹងប្រាសាទ',
      },
      quickOverview: {
        en: 'Building Angkor Wat required an estimated 5 to 10 million sandstone blocks quarried from Phnom Kulen and floated through a newly mapped 34 km canal network (Uchida & Shimoda, 2013), resting upon laterite cores, compacted sand trenches, and a stabilizing 190-meter-wide moat.',
        km: 'ការសាងសង់អង្គរវត្តប្រើដុំថ្មភក់ប្រមាណ ៥ ទៅ ១០ លានដុំ កាត់ពីភ្នំគូលែន និងដឹកតាមបណ្តាញព្រែកជីកប្រវែង ៣៤ គីឡូម៉ែត្រ (Uchida & Shimoda, 2013) ឈរលើគ្រឹះថ្មបាយក្រៀម ស្រទាប់ខ្សាច់បង្ហាប់ និងគូទឹកទទឹង ១៩០ ម៉ែត្រ។',
      },
      mapFocus: {
        label: { en: 'Phnom Kulen Quarries to Angkor Wat Corridor', km: 'តំបន់កាត់ថ្មភ្នំគូលែន ទៅអង្គរវត្ត' },
        coordinates: [104.05, 13.52],
        zoom: 10.5,
        provinceId: 'siem-reap',
        landmarkId: 'phnom-kulen',
      },
      sourceIds: ['uchida-shimoda-quarries', 'apsara-authority', 'gap-lidar-evans'],
      relatedFigureIds: ['suryavarman-ii'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1113-angkor-wat'],
      sections: [
        {
          id: 'aw-quarries-and-transport',
          heading: {
            en: 'Solving the Transport Mystery: 50+ Quarries and a 34 km Canal Grid',
            km: 'ការស្រាយអាថ៌កំបាំងដឹកជញ្ជូនថ្ម៖ កន្លែងកាត់ថ្មជាង ៥០ និងព្រែកជីក ៣៤ គីឡូម៉ែត្រ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['uchida-shimoda-quarries'],
          glossaryTermIds: ['sandstone', 'laterite', 'moat', 'corbelled-construction'],
          relatedLandmarkIds: ['angkor-wat', 'phnom-kulen'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Constructed primarily from fine-grained gray-to-yellowish-brown sandstone over an interior core of iron-rich laterite blocks, Angkor Wat was assembled without mortar. Masons ground adjoining faces against one another until joints fit tightly enough to resist a razor blade, locking courses with sandstone tenons and iron cramps. Yet for decades engineers puzzled over how millions of blocks—many weighing up to 1.5 metric tons—reached the plain from the sacred foothills of Phnom Kulen within a single king’s ~37-year reign.',
              km: 'សាងសង់ពីថ្មភក់គ្រាប់ល្អិតនៅខាងក្រៅ និងស្នូលថ្មបាយក្រៀមនៅខាងក្នុង ប្រាសាទអង្គរវត្តត្រូវបានផ្គុំឡើងដោយមិនប្រើកំបោរលាបឡើយ។ ជាងថ្មបានដុសផ្ទៃថ្មឱ្យស្មើភ្ជាប់គ្នាជិតស្និទ្ធ និងតភ្ជាប់ដោយដំណរ។ អស់រយៈពេលជាច្រើនទសវត្សរ៍ អ្នកវិស្វកម្មឆ្ងល់ថាតើគេដឹកដុំថ្មរាប់លានដុំ (ខ្លះទម្ងន់រហូតដល់ ១,៥ តោន) ពីជើងភ្នំគូលែនមកកាន់វាលទំនាបដោយរបៀបណាក្នុងរយៈពេលប្រមាណ ៣៧ ឆ្នាំ។',
            },
            {
              en: 'In 2013, Japanese researchers Etsuo Uchida and Ichita Shimoda (Waseda University) resolved the mystery using magnetic susceptibility measurements, ground surveys, and satellite imagery. They identified over 50 ancient quarry beds along the southeastern foothills of Phnom Kulen whose stone chemically matches Angkor Wat, and traced a direct network of engineered canals connecting the quarries to the Siem Reap river system—cutting the old 90-kilometer Tonle Sap detour down to a 34-kilometer direct water corridor along which rafts floated stone during the high-water monsoon.',
              km: 'នៅឆ្នាំ ២០១៣ អ្នកស្រាវជ្រាវជប៉ុន អេតស៊ុអុ អ៊ូឈីដា (Etsuo Uchida) និង អ៊ីឈីតា ស៊ីម៉ូដា (Ichita Shimoda) នៃសាកលវិទ្យាល័យវ៉ាសេដា បានស្រាយចម្ងល់នេះដោយប្រើការវាស់ដែនម៉ាញេទិកថ្ម និងរូបភាពផ្កាយរណប។ ពួកគេបានរកឃើញទីតាំងកាត់ថ្មបុរាណជាង ៥០ កន្លែងនៅជើងភ្នំគូលែនភាគអាគ្នេយ៍ និងរកឃើញបណ្តាញព្រែកជីកផ្ទាល់ប្រវែងប្រមាណ ៣៤ គីឡូម៉ែត្រតភ្ជាប់មកតំបន់អង្គរ ដែលអនុញ្ញាតឱ្យគេបណ្តែតថ្មតាមក្បូននារដូវវស្សា ជំនួសឱ្យផ្លូវវាង ៩០ គីឡូម៉ែត្រដែលគេធ្លាប់គិតពីមុន។',
            },
          ],
        },
        {
          id: 'aw-moat-stability',
          heading: {
            en: 'The Moat as Structural Engineering',
            km: 'គូទឹកជាប្រព័ន្ធវិស្វកម្មទប់លំនឹងដ៏អស្ចារ្យ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['apsara-authority', 'gap-lidar-evans'],
          glossaryTermIds: ['moat', 'laterite'],
          relatedLandmarkIds: ['angkor-wat'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Encircling Angkor Wat is a rectangular moat 5.5 kilometers in perimeter, 190 meters wide, and lined with stepped laterite embankments. Beyond its cosmological role representing the primordial ocean surrounding Mount Meru, the moat performs a crucial geotechnical function: Angkor’s alluvial clay-sand subsoil expands when wet and shrinks drastically during the dry season. By holding millions of cubic meters of groundwater continuously around the temple island, the moat keeps the sand-filled foundation trenches beneath Angkor Wat’s central towers at a stable moisture level—preventing catastrophic differential settling for nine centuries.',
              km: 'ព័ទ្ធជុំវិញអង្គរវត្តគឺជាគូទឹករាងចតុកោណប្រវែងជុំវិញ ៥,៥ គីឡូម៉ែត្រ និងទទឹង ១៩០ ម៉ែត្រ រៀបដោយថ្មបាយក្រៀម។ ក្រៅពីនិមិត្តរូបមហាសមុទ្រព័ទ្ធភ្នំព្រះសុមេរុ គូទឹកនេះមានមុខងារភូគព្ភសាស្ត្រ-វិស្វកម្មយ៉ាងសំខាន់៖ ដីល្បាប់អង្គរងាយរីកពេលសើម និងរួមពេលស្ងួត។ តាមរយៈការរក្សាទឹករាប់លានម៉ែត្រគូបជាប្រចាំ គូទឹកជួយរក្សាកម្រិតទឹកក្រោមដី និងស្រទាប់ខ្សាច់ក្រោមគ្រឹះប្រាសាទឱ្យមានលំនឹង ការពារប្រាង្គប្រាសាទមិនឱ្យស្រុតបាក់អស់រយៈពេលជិតប្រាំបួនសតវត្ស។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Uchida & Shimoda (2013) mapped 50+ quarries at Phnom Kulen linked to Angkor by a direct 34 km canal corridor.',
          km: 'អ៊ូឈីដា និង ស៊ីម៉ូដា (២០១៣) បានរកឃើញកន្លែងកាត់ថ្មជាង ៥០ នៅភ្នំគូលែន តភ្ជាប់មកអង្គរតាមព្រែកជីកប្រវែង ៣៤ គីឡូម៉ែត្រ។',
        },
        {
          en: 'Angkor Wat’s 190-meter-wide moat stabilizes groundwater pressure beneath the monument’s foundations year-round.',
          km: 'គូទឹកទទឹង ១៩០ ម៉ែត្រជួយរក្សាលំនឹងទឹកក្រោមដីក្រោមគ្រឹះប្រាសាទពេញមួយឆ្នាំ។',
        },
      ],
    },
    {
      id: 'aw-cosmology-layout-quincunx',
      number: 3,
      title: {
        en: 'Western Orientation, Mount Meru, and the Five Lotus Towers',
        km: 'ការបែរមុខទៅទិសខាងលិច ភ្នំព្រះសុមេរុ និងប្រាង្គផ្កាឈូកទាំងប្រាំ',
      },
      subtitle: {
        en: 'Architectural geometry, equinox alignment, concentric enclosures, and the soaring Bakan sanctuary',
        km: 'ធរណីមាត្រស្ថាបត្យកម្ម តម្រឹមថ្ងៃសមរាត្រី កំពែងព័ទ្ធជុំវិញ និងជាន់បាកានដ៏ខ្ពស់ត្រដែត',
      },
      quickOverview: {
        en: 'Unusually oriented toward the west—the cardinal direction of Vishnu—Angkor Wat rises across three concentric galleried terraces to five lotus-bud towers (quincunx) symbolizing the peaks of cosmic Mount Meru, reaching 65 meters above ground.',
        km: 'បែរមុខទៅទិសខាងលិចដែលជាទិសរបស់ព្រះវិស្ណុ អង្គរវត្តឡើងជាបីថ្នាក់ឆ្ពោះទៅកាន់ប្រាង្គផ្កាឈូកទាំងប្រាំតំណាងឱ្យកំពូលភ្នំព្រះសុមេរុ មានកម្ពស់ ៦៥ ម៉ែត្រ។',
      },
      sourceIds: ['unesco-angkor', 'apsara-authority', 'efeo-khmer-history'],
      relatedFigureIds: ['suryavarman-ii'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1113-angkor-wat'],
      sections: [
        {
          id: 'aw-west-orientation-and-meru',
          heading: {
            en: 'Reading the Sacred Blueprint in Stone',
            km: 'ការអានប្លង់ពិសិដ្ឋចារឹកលើថ្ម',
          },
          evidenceLevel: 'archaeological-interpretation',
          uncertaintyNote: {
            en: 'While the temple’s western orientation and spring/autumn equinox sunrise alignment over the central tower are empirically measured, scholars hold complementary views on whether the western axis primarily reflects Vishnu’s cosmological direction, funerary symbolism, or the layout of the royal highway west of Angkor Wat.',
            km: 'ខណៈទិសបែរទៅខាងលិច និងព្រះអាទិត្យរះចំកំពូលកណ្តាលនាថ្ងៃសមរាត្រីត្រូវបានវាស់វែងជាក់ស្តែង អ្នកប្រាជ្ញផ្តល់ការបកស្រាយបន្ថែមគ្នារវាងទិសព្រះវិស្ណុ និមិត្តរូបបុណ្យសព និងទីតាំងផ្លូវរាជ្យបុរាណ។',
          },
          sourceIds: ['unesco-angkor', 'apsara-authority'],
          glossaryTermIds: ['prasat', 'gopura', 'gallery', 'naga-balustrade'],
          relatedLandmarkIds: ['angkor-wat'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Approaching Angkor Wat from the west across its 200-meter sandstone causeway flanked by seven-headed naga balustrades—which symbolically bridge the human realm and the divine—the visitor passes through a grand three-towered Western Gopura into a spacious outer park. Inside, a 350-meter elevated axial walkway lined with cruciform terraces and twin "library" pavilions leads to the central temple mass, where three progressively higher rectangular galleries nest concentrically around the innermost Bakan terrace.',
              km: 'ពេលដើរចូលអង្គរវត្តពីទិសខាងលិចកាត់ស្ពានហាលប្រវែង ២០០ ម៉ែត្រអមដោយបង្កាន់ដៃនាគក្បាលប្រាំពីរ (និមិត្តរូបស្ពានឥន្ទធនូតភ្ជាប់ឋានមនុស្ស និងឋានទេវតា) អ្នកទស្សនាឆ្លងកាត់គោបុរៈខាងលិចចូលទៅកាន់ទីធ្លាធំល្វឹងល្វើយ។ បន្ទាប់មក ផ្លូវដើរថ្មភក់ប្រវែង ៣៥០ ម៉ែត្រអមដោយបណ្ណាល័យពីរនាំទៅដល់តួប្រាសាទកណ្តាល ដែលមានថែវបីជាន់ខ្ពស់ឡើងជាលំដាប់ព័ទ្ធជុំវិញជាន់បាកាន។',
            },
            {
              en: 'At the summit stand five soaring lotus-bud towers arranged in a quincunx (four at the corners and the tallest—65 meters above ground—at the center), depicting the five sacred peaks of Mount Meru, axis of the Hindu-Buddhist cosmos. Each tower’s profile is composed of subtly diminishing horizontal tiers (redans) curved upward like an unopened lotus blossom—a visual mastery of perspective that makes the monument appear simultaneously monumental and weightless against the sky. Twice each year, on the vernal (March) and autumnal (September) equinoxes, the rising sun aligns directly behind the central tower when viewed from the western causeway.',
              km: 'នៅលើកំពូលបាកាន ប្រាង្គផ្កាឈូកទាំងប្រាំត្រូវបានរៀបជាបញ្ចកោណ (បួននៅជ្រុង និងប្រាង្គកណ្តាលខ្ពស់បំផុត ៦៥ ម៉ែត្រ) តំណាងឱ្យកំពូលភ្នំព្រះសុមេរុទាំងប្រាំនៃចក្រវាឡ។ ប្រាង្គនីមួយៗមានថ្នាក់រួមតូចឡើងលើដូចផ្កាឈូកក្រពុំ ដែលបង្កើតភាពស្រស់ស្អាត និងសមាមាត្រឥតខ្ចោះ។ ពីរដងក្នុងមួយឆ្នាំ នៅថ្ងៃសមរាត្រីខែមីនា និងខែកញ្ញា ព្រះអាទិត្យរះឡើងចំកំពូលប្រាង្គកណ្តាលនៅពេលមើលពីផ្លូវចូលខាងលិច។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'The five lotus-bud towers in quincunx formation represent the sacred peaks of Mount Meru and rise 65 meters high.',
          km: 'ប្រាង្គផ្កាឈូកទាំងប្រាំតំណាងឱ្យកំពូលភ្នំព្រះសុមេរុ និងមានកម្ពស់ ៦៥ ម៉ែត្រ។',
        },
      ],
    },
    {
      id: 'aw-bas-reliefs-and-devatas',
      number: 4,
      title: {
        en: 'The Galleries of Stone Cinema: Bas-Reliefs, Devatas, and Apsaras',
        km: 'ថែវចម្លាក់ប្រវត្តិសាស្ត្រ៖ ចម្លាក់លៀន ទេពធីតា និងអប្សរា',
      },
      subtitle: {
        en: 'Over 600 meters of narrative reliefs—from the Churning of the Ocean of Milk to Suryavarman II’s royal procession—and nearly 1,800 unique devatas',
        km: 'ចម្លាក់រឿងប្រវែងជាង ៦០០ ម៉ែត្រ ពីកូរសមុទ្រទឹកដោះដល់ក្បួនទ័ពព្រះបាទសូរ្យវរ្ម័នទី២ និងទេពធីតាជិត ១.៨០០ អង្គ',
      },
      quickOverview: {
        en: 'Angkor Wat’s outer gallery preserves eight monumental sandstone bas-relief panels—including the Churning of the Ocean of Milk, the Battles of Kurukshetra and Lanka, and Suryavarman II’s court—alongside roughly 1,796 individually styled devatas.',
        km: 'ថែវខាងក្រៅនៃអង្គរវត្តមានផ្ទាំងចម្លាក់លៀនធំៗចំនួន ៨ រួមមានរឿងកូរសមុទ្រទឹកដោះ ចម្បាំងកុរុក្សេត្រ ចម្បាំងលង្កា និងក្បួនទ័ពព្រះបាទសូរ្យវរ្ម័នទី២ រួមជាមួយចម្លាក់ទេពធីតាប្រមាណ ១.៧៩៦ អង្គដែលមានម៉ូដសក់និងគ្រឿងអលង្ការខុសៗគ្នា។',
      },
      sourceIds: ['apsara-authority', 'unesco-angkor', 'efeo-khmer-history'],
      relatedFigureIds: ['suryavarman-ii'],
      relatedInscriptionIds: ['k-300'],
      relatedEventIds: ['evt-1113-angkor-wat'],
      sections: [
        {
          id: 'aw-eight-galleries',
          heading: {
            en: 'Eight Masterworks of Narrative Carving',
            km: 'ផ្ទាំងចម្លាក់រឿងដ៏វិចិត្រទាំងប្រាំបី',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['apsara-authority', 'efeo-khmer-history'],
          glossaryTermIds: ['bas-relief', 'gallery', 'devata', 'apsara'],
          relatedLandmarkIds: ['angkor-wat'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Walking counter-clockwise around the third-enclosure gallery (a direction associated with Vaishnava and funerary rites), visitors encounter over 600 linear meters of low-relief sandstone storytelling standing two meters tall: (1) West Gallery South: the Mahabharata Battle of Kurukshetra; (2) South Gallery West: the Historical Procession of Suryavarman II enthroned on Mount Sivapada, followed by named royal commanders, war elephants, and Siamese mercenaries; (3) South Gallery East: Heavens and Hells (37 heavens and 32 hells judged by Yama); (4) East Gallery South: the celebrated 49-meter Churning of the Ocean of Milk (Samudra Manthana), where 88 gods and 92 asuras pull the serpent Vasuki around Mount Mandara resting on Vishnu’s tortoise incarnation Kurma to churn the elixir of immortality (amrita).',
              km: 'ដើរតាមទិសច្រាសទ្រនិចនាឡិកាជុំវិញថែវជាន់ទីមួយ អ្នកទស្សនានឹងឃើញផ្ទាំងចម្លាក់លៀនប្រវែងជាង ៦០០ ម៉ែត្រ កម្ពស់ ២ ម៉ែត្រ៖ (១) ថែវខាងលិចត្បូង៖ ចម្បាំងកុរុក្សេត្រក្នុងរឿងមហាភារតៈ; (២) ថែវខាងត្បូងលិច៖ ក្បួនទ័ពប្រវត្តិសាស្ត្រព្រះបាទសូរ្យវរ្ម័នទី២ ជាមួយមេទ័ព និងដំរីសឹក; (៣) ថែវខាងត្បូងកើត៖ ឋានសួគ៌ និងឋាននរក; (៤) ថែវខាងកើតត្បូង៖ ផ្ទាំងកូរសមុទ្រទឹកដោះប្រវែង ៤៩ ម៉ែត្រ ដែលទេវតា ៨៨ អង្គ និងអសុរៈ ៩២ អង្គទាញនាគវាសុគីជុំវិញភ្នំមន្ទរៈដើម្បីបង្កើតទឹកអម្រឹត។',
            },
            {
              en: 'Continuing north: (5) East Gallery North: Vishnu’s Victory over the Asuras (carved in the 16th century under King Ang Chan); (6) North Gallery East: Krishna’s Victory over Bana (also 16th century); (7) North Gallery West: Battle of the Gods and Demons; and (8) West Gallery North: the Reamker/Ramayana Battle of Lanka featuring Rama, Hanuman, and the ten-headed Ravana. Across Angkor Wat’s walls and pillars also stand approximately 1,796 serene celestial maidens (devatas—standing female deities, distinct from dancing apsaras)—wearing 37 documented styles of elaborate hairstyles, diadems, and patterned sampot textiles that provide priceless visual documentation of twelfth-century Khmer court dress.',
              km: 'បន្តទៅខាងជើង៖ (៥) ថែវខាងកើតជើង៖ ជ័យជម្នះព្រះវិស្ណុលើអសុរៈ (ឆ្លាក់បង្ហើយនាសតវត្សទី ១៦ ក្នុងរជ្ជកាលព្រះបាទអង្គចន្ទ); (៦) ថែវខាងជើងកើត៖ ជ័យជម្នះព្រះគ្រឹស្ណៈលើបាណៈ; (៧) ថែវខាងជើងលិច៖ ចម្បាំងទេវតា និងអសុរៈ; និង (៨) ថែវខាងលិចជើង៖ ចម្បាំងក្រុងលង្កាក្នុងរឿងរាមកេរ្តិ៍។ នៅលើជញ្ជាំង និងសសរប្រាសាទក៏មានចម្លាក់ទេពធីតាប្រមាណ ១.៧៩៦ អង្គ ដែលមានម៉ូដសក់ប្រមាណ ៣៧ បែប និងសំពត់ផ្កាភ្ញីខុសៗគ្នា ផ្តល់ជាភស្តុតាងដ៏មានតម្លៃអំពីសម្លៀកបំពាក់សតវត្សទី ១២។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Two northeast gallery panels were completed in the mid-16th century (1546–1564) under King Ang Chan I.',
          km: 'ផ្ទាំងចម្លាក់ពីរនៅជ្រុងឦសានត្រូវបានឆ្លាក់បង្ហើយនៅសតវត្សទី ១៦ (១៥៤៦–១៥៦៤) ក្នុងរជ្ជកាលព្រះបាទអង្គចន្ទទី១។',
        },
        {
          en: 'Nearly 1,800 standing devatas preserve 37 documented hairstyles and intricate 12th-century Khmer textile patterns.',
          km: 'ចម្លាក់ទេពធីតាជិត ១.៨០០ អង្គរក្សាទុកម៉ូដសក់ ៣៧ បែប និងក្បាច់សំពត់ខ្មែរសតវត្សទី ១២។',
        },
      ],
    },
    {
      id: 'aw-living-buddhist-temple-conservation-identity',
      number: 5,
      title: {
        en: 'Living Theravada Sanctuary, Conservation, and National Identity',
        km: 'មជ្ឈមណ្ឌលព្រះពុទ្ធសាសនារស់រវើក ការអភិរក្ស និងអត្តសញ្ញាណជាតិ',
      },
      subtitle: {
        en: 'Preah Poan, the 16th–18th century IMA inscriptions, APSARA & ICC-Angkor, and Angkor Wat on Cambodia’s flag',
        km: 'ព្រះពាន់ សិលាចារឹក IMA សតវត្សទី ១៦–១៨ អាជ្ញាធរអប្សរា និងអង្គរវត្តលើទង់ជាតិកម្ពុជា',
      },
      quickOverview: {
        en: 'Never truly "lost" in the jungle, Angkor Wat transitioned smoothly into a Theravada Buddhist monastery—documented by 40+ Middle Khmer IMA inscriptions and two active pagodas inside its grounds—and today anchors international conservation under APSARA and ICC-Angkor.',
        km: 'មិនដែល «បាត់ខ្លួន» ក្នុងព្រៃឡើយ អង្គរវត្តបានវិវត្តជាមជ្ឈមណ្ឌលព្រះពុទ្ធសាសនាថេរវាទដែលមានសិលាចារឹក IMA ជាង ៤០ ផ្ទាំង និងវត្តពុទ្ធសាសនាពីរនៅខាងក្នុងបរិវេណ ហើយសព្វថ្ងៃជាស្នូលនៃការអភិរក្សក្រោមអាជ្ញាធរជាតិអប្សរា និង ICC-Angkor។',
      },
      sourceIds: ['unesco-angkor', 'apsara-authority', 'cik-efeo'],
      relatedFigureIds: ['ang-chan-i', 'henri-marchal'],
      relatedInscriptionIds: ['ima-38'],
      relatedEventIds: ['evt-1701-ima38', 'evt-1992-angkor-unesco'],
      sections: [
        {
          id: 'aw-never-abandoned',
          heading: {
            en: 'Correcting the "Rediscovery" Myth and Preserving Living Heritage',
            km: 'ការកែតម្រូវជំនឿខុសអំពី «ការរកឃើញឡើងវិញ» និងការថែរក្សាបេតិកភណ្ឌរស់',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['apsara-authority', 'cik-efeo', 'unesco-angkor'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['angkor-wat'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'A persistent colonial-era misconception claimed that French naturalist Henri Mouhot "discovered" a forgotten Angkor Wat in 1860. In reality, Mouhot himself explicitly wrote that Cambodian monks lived at the temple, maintained its galleries, and welcomed pilgrims from across Cambodia, Laos, Siam, and even seventeenth-century Japan (including pilgrim Ukondayu Kazufusa, who drew a famous 1632 ink plan of Angkor Wat). Between the 16th and 18th centuries, Khmer kings, queens, officials, and lay devotees carved more than forty Middle Khmer inscriptions—the Inscriptions Modernes d’Angkor (IMA)—along the pillars of Preah Poan (Gallery of a Thousand Buddhas), recording acts of merit, restoration of statues, and poetic reflections such as Jaiyannan’s 1701 CE Grande Inscription (IMA 38).',
              km: 'ការយល់ច្រឡំសម័យអាណានិគមមួយតែងនិយាយថា អ្នកធម្មជាតិវិទូបារាំង ហង់រី មូហូត (Henri Mouhot) បាន «រកឃើញ» អង្គរវត្តនៅឆ្នាំ ១៨៦០។ តាមការពិត មូហូតខ្លួនឯងបានសរសេរយ៉ាងច្បាស់ថា ព្រះសង្ឃខ្មែរបានគង់នៅថែរក្សាប្រាសាទ និងទទួលអ្នកធម្មយាត្រាជាប្រចាំ រួមទាំងអ្នកធម្មយាត្រាជប៉ុននៅសតវត្សទី ១៧ ផងដែរ។ ចន្លោះសតវត្សទី ១៦ និង ១៨ ព្រះមហាក្សត្រ មន្ត្រី និងពុទ្ធបរិស័ទខ្មែរបានចារឹកសិលាចារឹកជាង ៤០ ផ្ទាំង (IMA) នៅថែវព្រះពាន់ ដូចជាមហាសិលាចារឹកអង្គរឆ្នាំ ១៧០១ (IMA 38)។',
            },
            {
              en: 'Since Angkor’s 1992 UNESCO World Heritage inscription, the APSARA National Authority (founded 1995) and the International Coordinating Committee for Angkor (ICC-Angkor, co-chaired by France and Japan) have partnered with conservation teams from Cambodia, Germany (GACP, conserving devatas), Japan (Sophia University & JASA, restoring the western causeway), India, Italy, China, and the United States to safeguard Angkor Wat’s sandstone, drainage, and surrounding living villages. Featured continuously on Cambodia’s national flag since 1863, Angkor Wat stands not as a silent relic, but as the beating spiritual and cultural heart of the Cambodian people.',
              km: 'ចាប់តាំងពីការចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO នៅឆ្នាំ ១៩៩២ អាជ្ញាធរជាតិអប្សរា និងគណៈកម្មាធិការអន្តរជាតិ ICC-Angkor បានសហការជាមួយអ្នកជំនាញកម្ពុជា និងអន្តរជាតិ (ដូចជាគម្រោង GACP ជួសជុលចម្លាក់ទេពធីតា និងសាកលវិទ្យាល័យសូហ្វីយ៉ាជប៉ុនជួសជុលស្ពានហាលខាងលិច) ដើម្បីអភិរក្សថ្មភក់ និងភូមិប្រពៃណីជុំវិញ។ ស្ថិតនៅលើទង់ជាតិកម្ពុជាជាប់ជាប្រចាំតាំងពីឆ្នាំ ១៨៦៣ អង្គរវត្តមិនមែនជាប្រាសាទស្ងប់ស្ងាត់បោះបង់ចោលឡើយ ប៉ុន្តែជាបេះដូងវិញ្ញាណ និងវប្បធម៌ដ៏រស់រវើករបស់ប្រជាជនកម្ពុជា។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Angkor Wat was never "lost": 40+ IMA inscriptions (16th–18th c.) and active Buddhist monasteries prove unbroken Khmer stewardship.',
          km: 'អង្គរវត្តមិនដែលបាត់ខ្លួនឡើយ៖ សិលាចារឹក IMA ជាង ៤០ ផ្ទាំង និងវត្តពុទ្ធសាសនាបញ្ជាក់ពីការថែរក្សាមិនដាច់របស់ខ្មែរ។',
        },
        {
          en: 'APSARA National Authority and ICC-Angkor coordinate global scientific conservation across the 401 km² Angkor Park.',
          km: 'អាជ្ញាធរជាតិអប្សរា និង ICC-Angkor សម្របសម្រួលការអភិរក្សវិទ្យាសាស្ត្រអន្តរជាតិទូទាំងឧទ្យានអង្គរ។',
        },
      ],
    },
  ],
};
