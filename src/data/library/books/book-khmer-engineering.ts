import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_KHMER_ENGINEERING: DigitalBook = {
  id: 'book-khmer-engineering',
  bookNumber: 'Engineering Monograph',
  collectionId: 'ancient-engineering',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Ancient Khmer Engineering: Hydraulics, Stone Masonry & Urban Planning',
    km: 'វិស្វកម្មខ្មែរបុរាណ៖ ធារាសាស្ត្រ សំណង់ថ្ម និងនគរូបនីយកម្ម',
  },
  subtitle: {
    en: 'West and East Barays, corbelled stone vaults, laterite foundations, royal highways, and the LiDAR revolution of Greater Angkor',
    km: 'បារាយណ៍ខាងលិច និងខាងកើត ដំបូលកោងតម្រួត គ្រឹះថ្មបាយក្រៀម ផ្លូវរាជ្យបុរាណ និងរបកគំហើញ LiDAR នៅមហានគរអង្គរ',
  },
  introduction: {
    en: 'Behind the poetic beauty of Cambodia’s temples lay one of the ancient world’s most ambitious civil-engineering traditions. Khmer engineers mastered three distinct structural materials—fired brick, iron-rich laterite, and fine sandstone—while reshaping an entire 1,000-square-kilometer monsoon landscape with giant above-ground reservoirs (barays), diversion weirs, masonry bridges, and orthogonal urban grids. This monograph separates documented archaeological evidence from engineering hypotheses to explain how Angkor’s builders harnessed water and stone.',
    km: 'នៅពីក្រោយសម្រស់កំណាព្យនៃប្រាសាទកម្ពុជា គឺជាប្រពៃណីវិស្វកម្មសំណង់ស៊ីវិលដ៏អស្ចារ្យបំផុតមួយនៃពិភពលោកបុរាណ។ វិស្វករខ្មែរបានស្ទាត់ជំនាញលើសម្ភារៈសំណង់បីប្រភេទគឺ ឥដ្ឋដុត ថ្មបាយក្រៀម និងថ្មភក់ ខណៈបានកែច្នៃផ្ទៃដីមូសុងប្រមាណ ១.០០០ គីឡូម៉ែត្រការ៉េដោយបារាយណ៍ដ៏ធំ ទំនប់បង្វែរទឹក ស្ពានថ្ម និងប្លង់ទីក្រុងក្រឡាចត្រង្គ។ សៀវភៅនេះបែងចែកយ៉ាងច្បាស់រវាងភស្តុតាងបុរាណវិទ្យា និងសម្មតិកម្មវិស្វកម្ម ដើម្បីពន្យល់ពីរបៀបដែលស្ថាបត្យករអង្គរគ្រប់គ្រងទឹក និងថ្ម។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'neak-pean' },
  coverAccent: '#255360',
  periodIds: ['early-angkor', 'classical-angkor', 'bayon-late-angkor'],
  relatedProvinceIds: ['siem-reap', 'kampong-thom', 'preah-vihear'],
  relatedLandmarkIds: ['west-baray', 'angkor-wat', 'phnom-kulen', 'kampong-kdei-bridge', 'neak-pean'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['gap-lidar-evans', 'uchida-shimoda-quarries', 'apsara-authority', 'unesco-angkor'],
  chapters: [
    {
      id: 'hydraulic-city-barays-lidar',
      number: 1,
      title: {
        en: 'The Hydraulic City: Barays, Canals, and Airborne LiDAR',
        km: 'ទីក្រុងធារាសាស្ត្រ៖ បារាយណ៍ ប្រឡាយ និងការស្កេន LiDAR ពីលើអាកាស',
      },
      subtitle: {
        en: 'How Khmer engineers captured Kulen runoff across Greater Angkor’s 1,000 km² water web',
        km: 'របៀបដែលវិស្វករខ្មែរប្រមូលទឹកពីភ្នំគូលែនឆ្លងកាត់បណ្តាញទឹក ១.០០០ គីឡូម៉ែត្រការ៉េ',
      },
      quickOverview: {
        en: 'Rather than digging deep pits, Khmer engineers built colossal above-ground reservoirs (barays) enclosed by earthen dikes—such as the 8 km West Baray holding ~50 million m³—connected via diversion canals to rivers descending from Phnom Kulen.',
        km: 'ជំនួសឱ្យការជីករណ្តៅជ្រៅ វិស្វករខ្មែរបានសាងសង់បារាយណ៍លើដីព័ទ្ធដោយទំនប់ដីដ៏ធំ ដូចជាបារាយណ៍ខាងលិចប្រវែង ៨ គីឡូម៉ែត្រ (ផ្ទុកទឹកប្រមាណ ៥០ លានម៉ែត្រគូប) តភ្ជាប់ដោយប្រឡាយបង្វែរទឹកពីភ្នំគូលែន។',
      },
      mapFocus: {
        label: { en: 'West Baray Hydraulic Reservoir, Siem Reap', km: 'បារាយណ៍ខាងលិច ខេត្តសៀមរាប' },
        coordinates: [103.80, 13.434],
        zoom: 12,
        provinceId: 'siem-reap',
        landmarkId: 'west-baray',
      },
      sourceIds: ['gap-lidar-evans', 'apsara-authority'],
      relatedFigureIds: ['indravarman-i', 'yasovarman-i', 'suryavarman-i'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-890-yasodharapura'],
      sections: [
        {
          id: 'baray-design-and-debate',
          heading: {
            en: 'Barays: Sacred Mirrors, Flood Buffers, and Agricultural Insurance',
            km: 'បារាយណ៍៖ និមិត្តរូបសាសនា ការពារទឹកជំនន់ និងសន្តិសុខកសិកម្ម',
          },
          evidenceLevel: 'archaeological-interpretation',
          uncertaintyNote: {
            en: 'For decades scholars debated whether barays were primarily utilitarian irrigation reservoirs (Bernard-Philippe Groslier) or purely symbolic cosmic oceans (W.J. van Liere). Greater Angkor Project excavations of masonry sluices and outlet canals demonstrate they served BOTH cosmological and practical hydraulic-stabilization functions.',
            km: 'អស់ជាច្រើនទសវត្សរ៍ អ្នកប្រាជ្ញពិភាក្សាថាបារាយណ៍មានតួនាទីស្រោចស្រពកសិកម្ម ឬជានិមិត្តរូបសាសនា។ កំណាយរកឃើញទ្វារទឹកថ្ម និងប្រឡាយបង្ហូររបស់គម្រោង Greater Angkor បង្ហាញថាបារាយណ៍បម្រើមុខងារទាំងពីររួមគ្នា។',
          },
          sourceIds: ['gap-lidar-evans', 'apsara-authority'],
          glossaryTermIds: ['baray', 'moat'],
          relatedLandmarkIds: ['west-baray', 'neak-pean'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Cambodia’s climate alternates sharply between a six-month southwest monsoon (May–October) and a parched dry season (November–April). To thrive on the gently sloping plain between Phnom Kulen and Tonle Sap Lake, Angkorian engineers progressively constructed four colossal rectangular barays: Indratataka at Roluos (late 9th c.), the East Baray (7.5 × 1.8 km, c. 900 CE), the West Baray (8.0 × 2.1 km, 11th c., still holding water today), and the Jayatataka / North Baray (3.5 × 0.9 km, late 12th c., enclosing Neak Pean).',
              km: 'អាកាសធាតុកម្ពុជាឆ្លាស់គ្នារវាងរដូវវស្សា និងរដូវប្រាំង។ ដើម្បីរីកចម្រើនលើវាលទំនាបរវាងភ្នំគូលែន និងបឹងទន្លេសាប វិស្វករអង្គរបានកសាងបារាយណ៍ធំៗចំនួន ៤ ជាបន្តបន្ទាប់៖ បារាយណ៍ឥន្ទ្រតដាកនៅរលួស បារាយណ៍ខាងកើត (៧,៥ × ១,៨ គ.ម.) បារាយណ៍ខាងលិច (៨ × ២,១ គ.ម. ដែលនៅមានទឹកសព្វថ្ងៃ) និងបារាយណ៍ខាងជើង (ជ័យតដាក មានប្រាសាទនាគព័ន្ធនៅកណ្តាល)។',
            },
            {
              en: 'Crucially, barays were NOT dug as sunken ponds; engineers raised massive earthen embankments directly atop the sloping ground so stored water sat above surrounding fields and could be released by gravity through stone-lined spillways (such as the excavated masonry sluice at Krol Romeas on the East Baray). Airborne LiDAR surveys conducted in 2012 and 2015 by Damian Evans, Roland Fletcher, and APSARA mapped thousands of kilometers of feeder canals, flood-diversion dikes, and residential house-mounds, demonstrating how Greater Angkor functioned as an integrated watershed-scale hydraulic metropolis.',
              km: 'ចំណុចវិស្វកម្មដ៏សំខាន់គឺ បារាយណ៍មិនមែនជីកជាស្រះជ្រៅទេ ប៉ុន្តែគេលើកទំនប់ដីដ៏ធំនៅលើផ្ទៃដីទេរ ដើម្បីឱ្យកម្រិតទឹកខ្ពស់ជាងវាលស្រែជុំវិញ និងអាចបង្ហូរចេញដោយកម្លាំងទំនាញផែនដីតាមទ្វារទឹកថ្ម (ដូចជាទ្វារទឹកក្រោលរមាសនៅបារាយណ៍ខាងកើត)។ ការស្កេន LiDAR ឆ្នាំ ២០១២ និង ២០១៥ បានគូសផែនទីប្រឡាយបង្ហូរទឹក ទំនប់បង្វែរទឹក និងទួលភូមិរាប់ពាន់ ដែលបញ្ជាក់ថាអង្គរគឺជាទីក្រុងធារាសាស្ត្រគ្រប់គ្រងអាងទឹកទាំងមូល។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Barays were built above ground using earthen dikes so water could flow outward by gravity through stone spillways.',
          km: 'បារាយណ៍ត្រូវបានលើកទំនប់លើផ្ទៃដី ដើម្បីឱ្យទឹកអាចហូរចេញតាមកម្លាំងទំនាញផែនដីតាមទ្វារទឹកថ្ម។',
        },
      ],
    },
    {
      id: 'stone-masonry-corbel-roads',
      number: 2,
      title: {
        en: 'Brick, Laterite, Sandstone, Corbelled Vaults, and Imperial Highways',
        km: 'ឥដ្ឋ ថ្មបាយក្រៀម ថ្មភក់ ដំបូលកោងតម្រួត និងផ្លូវរាជ្យបុរាណ',
      },
      subtitle: {
        en: 'Material science of Khmer monuments, dry-stone construction, and the corbelled masonry bridge of Kampong Kdei',
        km: 'វិទ្យាសាស្ត្រសម្ភារៈប្រាសាទខ្មែរ សំណង់ថ្មគ្មានកំបោរ និងស្ពានថ្មកោងកំពង់ក្តី',
      },
      quickOverview: {
        en: 'Khmer builders paired porous iron-rich laterite (for foundations, walls, and bridges) with fine-grained sandstone (for precision carvings), spanning galleries and 21-arch stone bridges like Spean Praptos using corbelled masonry rather than true keystone arches.',
        km: 'ស្ថាបត្យករខ្មែរប្រើថ្មបាយក្រៀមសម្រាប់គ្រឹះ កំពែង និងស្ពាន រួមជាមួយថ្មភក់សម្រាប់ចម្លាក់ល្អិតល្អន់ ដោយប្រើបច្ចេកទេសតម្រួតថ្ម (corbelled vault) សម្រាប់ដំបូលថែវ និងស្ពានប្រាំពីរទិសដូចជាស្ពានកំពង់ក្តី។',
      },
      mapFocus: {
        label: { en: 'Spean Praptos (Kampong Kdei Ancient Bridge)', km: 'ស្ពានប្រាប់ទិស (ស្ពានកំពង់ក្តី)' },
        coordinates: [104.342, 13.128],
        zoom: 13.5,
        provinceId: 'siem-reap',
        landmarkId: 'kampong-kdei-bridge',
      },
      sourceIds: ['uchida-shimoda-quarries', 'apsara-authority', 'efeo-khmer-history'],
      relatedFigureIds: ['jayavarman-vii'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1181-jayavarman-vii'],
      sections: [
        {
          id: 'materials-and-corbelling',
          heading: {
            en: 'Three Materials and the Physics of Corbelled Masonry',
            km: 'សម្ភារៈសំណង់បីប្រភេទ និងរូបវិទ្យានៃដំបូលថ្មតម្រួត',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['uchida-shimoda-quarries', 'efeo-khmer-history'],
          glossaryTermIds: ['laterite', 'sandstone', 'corbelled-construction', 'naga-balustrade'],
          relatedLandmarkIds: ['kampong-kdei-bridge', 'ta-keo', 'sambor-prei-kuk'],
          relatedProvinceIds: ['siem-reap', 'kampong-thom'],
          paragraphs: [
            {
              en: 'Khmer structural evolution moved across three primary materials. In the 7th–9th centuries (Sambor Prei Kuk, Preah Ko), builders favored fired clay bricks rubbed flat and bonded with a barely visible vegetable-resin mortar. From the 10th century onward, massive temple-mountains relied on laterite—an iron-oxide-rich tropical subsoil that is soft enough to cut into blocks with iron chisels when freshly quarried, then hardens irreversibly into durable rock upon exposure to air—for hidden structural cores, foundations, enclosure walls, and bridges, clad externally in finely carved sandstone.',
              km: 'ការវិវត្តសំណង់ខ្មែរឆ្លងកាត់សម្ភារៈសំខាន់បី៖ នៅសតវត្សទី ៧–៩ គេនិយមឥដ្ឋដុតភ្ជាប់ដោយជ័រធម្មជាតិ។ ចាប់ពីសតវត្សទី ១០ មក ប្រាសាទភ្នំធំៗប្រើថ្មបាយក្រៀម (ដែលទន់ងាយកាត់ពេលជីកថ្មីៗ រួចរឹងដូចថ្មពេលត្រូវខ្យល់) សម្រាប់គ្រឹះ កំពែង និងស្ពាន រួចស្រោបខាងក្រៅដោយថ្មភក់សម្រាប់ឆ្លាក់ក្បាច់លម្អ។',
            },
            {
              en: 'Unlike Roman builders, Khmer engineers never adopted the radiating voussoir keystone arch. Instead, they mastered corbelled construction: laying each successive horizontal course of stone slightly inward until opposing walls met beneath a cap block, then carving the underside smooth. Because corbelled vaults cannot span wide rooms without destabilizing, Angkorian galleries are narrow and graceful, often paired with wooden-beam half-vaulted aisles. The same corbelled principle produced monumental stone bridges along Angkor’s royal highway network—exemplified by Spean Praptos at Kampong Kdei (87 meters long, 21 narrow corbelled arches of laterite guarded by sandstone nagas), which carried traffic across the Chikreng River for over eight centuries.',
              km: 'ខុសពីស្ថាបត្យកររ៉ូម៉ាំង វិស្វករខ្មែរមិនប្រើក្លោងទ្វារកោងគន្លឹះទេ ប៉ុន្តែស្ទាត់ជំនាញបច្ចេកទេសតម្រួតថ្ម (corbelled construction) ដោយតម្រៀបជួរថ្មផ្តេកលយចូលបន្តិចម្តងៗរហូតដល់ជួបគ្នានៅខាងលើ។ បច្ចេកទេសដូចគ្នានេះត្រូវបានប្រើដើម្បីកសាងស្ពានថ្មតាមបណ្តោយផ្លូវរាជ្យបុរាណ ដូចជាស្ពានប្រាប់ទិស (ស្ពានកំពង់ក្តី) ប្រវែង ៨៧ ម៉ែត្រ មានប្រឡោះទឹកតម្រួត ២១ ប្រឡោះ សាងសង់ពីថ្មបាយក្រៀម និងបង្កាន់ដៃនាគថ្មភក់ ដែលប្រើប្រាស់អស់រយៈពេលជាងប្រាំបីសតវត្ស។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Laterite cuts easily when fresh and hardens permanently in air, making it ideal for foundations, walls, and bridges.',
          km: 'ថ្មបាយក្រៀមងាយកាត់ពេលជីកថ្មីៗ ហើយរឹងមាំជានិរន្តរ៍ពេលត្រូវខ្យល់ ស័ក្តិសមសម្រាប់គ្រឹះ កំពែង និងស្ពាន។',
        },
        {
          en: 'Spean Praptos (Kampong Kdei) spans 87 meters on 21 corbelled laterite arches along the ancient Angkor–Phimai/Sambor road network.',
          km: 'ស្ពានប្រាប់ទិស (កំពង់ក្តី) មានប្រវែង ៨៧ ម៉ែត្រ និងប្រឡោះកោងតម្រួត ២១ ប្រឡោះតាមបណ្តាញផ្លូវរាជ្យបុរាណ។',
        },
      ],
    },
  ],
};
