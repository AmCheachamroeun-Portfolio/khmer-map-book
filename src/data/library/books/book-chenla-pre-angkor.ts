import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_CHENLA_PRE_ANGKOR: DigitalBook = {
  id: 'book-chenla-pre-angkor',
  bookNumber: 'Book III',
  collectionId: 'cambodian-history',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Chenla and Pre-Angkor Cambodia: Isanapura and the First Khmer Inscriptions',
    km: 'សម័យចេនឡា និងកម្ពុជាមុនអង្គរ៖ ឦសានបុរៈ និងសិលាចារឹកខ្មែរដំបូងៗ',
  },
  subtitle: {
    en: 'Sambor Prei Kuk, King Isanavarman I, the 611 CE Old Khmer stele of Angkor Borei, and the transition toward Angkor (c. 550 – 802 CE)',
    km: 'សំបូរព្រៃគុក ព្រះបាទឦសានវរ្ម័នទី១ សិលាចារឹកខ្មែរបុរាណ គ.ស. ៦១១ នៅអង្គរបុរី និងអន្តរកាលឈានទៅរកអង្គរ (ប្រហែល គ.ស. ៥៥០ – ៨០២)',
  },
  introduction: {
    en: 'Between the mid-sixth and late eighth centuries CE, political gravity in Cambodia shifted inland from the coastal Mekong Delta toward the rich agricultural basins of the Mekong, Sen, and Tonle Sap rivers. Known in Chinese chronicles as "Chenla" (Zhenla), this Pre-Angkorian era marks a decisive milestone in Cambodian civilization: for the first time, Cambodian voices speak directly to us in their own language through stone inscriptions in Old Khmer alongside learned Sanskrit poetry. Its crowning physical legacy is Isanapura—modern Sambor Prei Kuk in Kampong Thom Province, a UNESCO World Heritage site whose brick sanctuaries established the architectural grammar of Khmer art.',
    km: 'ចន្លោះពាក់កណ្តាលសតវត្សទី ៦ និងចុងសតវត្សទី ៨ មជ្ឈមណ្ឌលនយោបាយកម្ពុជាបានផ្លាស់ប្តូរចូលមកតំបន់ដីគោកខាងក្នុង តាមអាងទន្លេមេគង្គ ស្ទឹងសែន និងបឹងទន្លេសាប។ ត្រូវបានកត់ត្រាក្នុងប្រវត្តិសាស្ត្រចិនថា «ចេនឡា» សម័យមុនអង្គរនេះគឺជាចំណុចរបត់ដ៏សំខាន់បំផុតក្នុងអរិយធម៌កម្ពុជា៖ ជាលើកដំបូង ជនជាតិខ្មែរបានបន្សល់សំឡេងផ្ទាល់ខ្លួនតាមរយៈសិលាចារឹកភាសាខ្មែរបុរាណ រួមជាមួយកំណាព្យភាសាសំស្ក្រឹត។ មរតកស្ថាបត្យកម្មដ៏ឧត្តុង្គឧត្តមបំផុតនៃសម័យនេះគឺទីក្រុងឦសានបុរៈ ឬតំបន់ប្រាសាទសំបូរព្រៃគុកក្នុងខេត្តកំពង់ធំ ដែលជាបេតិកភណ្ឌពិភពលោក UNESCO និងជាគ្រឹះនៃរចនាបថស្ថាបត្យកម្មខ្មែរ។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'sambor-prei-kuk' },
  coverAccent: '#8a4a2b',
  periodIds: ['chenla'],
  relatedProvinceIds: ['kampong-thom', 'takeo', 'stung-treng', 'kratie', 'kampong-cham', 'siem-reap'],
  relatedLandmarkIds: ['sambor-prei-kuk', 'phnom-da', 'ak-yum'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['unesco-sambor', 'cik-efeo', 'chandler-vickery-history', 'efeo-khmer-history', 'national-museum-kh'],
  chapters: [
    {
      id: 'isanapura-sambor-prei-kuk',
      number: 1,
      title: {
        en: 'Isanapura (Sambor Prei Kuk) and the Reign of Isanavarman I',
        km: 'ឦសានបុរៈ (សំបូរព្រៃគុក) និងរជ្ជកាលព្រះបាទឦសានវរ្ម័នទី១',
      },
      subtitle: {
        en: 'Brick temple architecture, octagonal prasats, and the UNESCO World Heritage sanctuary of Kampong Thom',
        km: 'ស្ថាបត្យកម្មប្រាសាទឥដ្ឋ ប្រាង្គប្រាំបីជ្រុង និងតំបន់បេតិកភណ្ឌពិភពលោក UNESCO នៅខេត្តកំពង់ធំ',
      },
      quickOverview: {
        en: 'Founded by King Isanavarman I (r. c. 616–637 CE) along the Sen River in Kampong Thom, Isanapura (Sambor Prei Kuk) preserves over 100 fired-brick sanctuaries—including rare octagonal towers—that laid the foundations for Angkorian art.',
        km: 'ស្ថាបនាឡើងដោយព្រះបាទឦសានវរ្ម័នទី១ (សោយរាជ្យប្រហែល គ.ស. ៦១៦–៦៣៧) តាមដងស្ទឹងសែនក្នុងខេត្តកំពង់ធំ ទីក្រុងឦសានបុរៈ (សំបូរព្រៃគុក) រក្សាប្រាសាទឥដ្ឋជាង ១០០ រួមទាំងប្រាង្គប្រាំបីជ្រុងដ៏កម្រ ដែលជាគ្រឹះនៃសិល្បៈអង្គរ។',
      },
      mapFocus: {
        label: { en: 'Sambor Prei Kuk (Ancient Isanapura)', km: 'សំបូរព្រៃគុក (អតីតឦសានបុរៈ)' },
        coordinates: [105.042, 12.868],
        zoom: 12.5,
        provinceId: 'kampong-thom',
        landmarkId: 'sambor-prei-kuk',
      },
      sourceIds: ['unesco-sambor', 'efeo-khmer-history'],
      relatedFigureIds: ['isanavarman-i', 'bhavavarman-i'],
      relatedInscriptionIds: ['k-149'],
      relatedEventIds: ['evt-sambor-prei-kuk-capital'],
      sections: [
        {
          id: 'political-rise-chenla',
          heading: {
            en: 'From Bhavavarman I to the Splendor of Isanavarman I',
            km: 'ពីព្រះបាទភវវរ្ម័នទី១ ដល់ភាពរុងរឿងនៃព្រះបាទឦសានវរ្ម័នទី១',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['unesco-sambor', 'chandler-vickery-history'],
          glossaryTermIds: ['prasat', 'lintel'],
          relatedLandmarkIds: ['sambor-prei-kuk'],
          relatedProvinceIds: ['kampong-thom'],
          paragraphs: [
            {
              en: 'In the late sixth century, inland rulers such as Bhavavarman I and his brother Mahendravarman (Citrasena) consolidated power across northern and central Cambodia, erecting Sanskrit inscriptions dedicating Shiva lingas along the Mekong and Mun river basins. It was Mahendravarman’s son, King Isanavarman I (reigned c. 616–637 CE), who unified much of lowland Cambodia and established a magnificent walled capital named Isanapura on the banks of the Sen River in present-day Kampong Thom Province.',
              km: 'នៅចុងសតវត្សទី ៦ ព្រះមហាក្សត្រតំបន់ដីគោកខាងក្នុងដូចជា ព្រះបាទភវវរ្ម័នទី១ និងព្រះអនុជមហេន្ទ្រវរ្ម័ន (ចិត្រសេន) បានពង្រឹងអំណាចនៅភាគខាងជើង និងកណ្តាលកម្ពុជា ដោយបន្សល់សិលាចារឹកសំស្ក្រឹតឧទ្ទិសសិវលិង្គតាមដងទន្លេមេគង្គ។ បុត្រារបស់ព្រះបាទមហេន្ទ្រវរ្ម័ន គឺព្រះបាទឦសានវរ្ម័នទី១ (សោយរាជ្យប្រហែល គ.ស. ៦១៦–៦៣៧) បានបង្រួបបង្រួមដែនដីទំនាបកម្ពុជាភាគច្រើន និងកសាងរាជធានីដ៏ធំស្កឹមស្កៃឈ្មោះ «ឦសានបុរៈ» នៅតាមដងស្ទឹងសែនក្នុងខេត្តកំពង់ធំបច្ចុប្បន្ន។',
            },
            {
              en: 'Chinese Tang Dynasty chronicles describe Isanapura as a thriving metropolis of more than twenty thousand households, centered on a grand audience hall where the king held court every three days wearing a golden crown and pearls, flanked by ministers and royal guards. Today, the wooded 25-square-kilometer archaeological zone of Sambor Prei Kuk—inscribed as a UNESCO World Heritage Site in July 2017—preserves the walled urban quarter to the west and three monumental temple complexes to the east: the North Group (Prasat Sambor), Central Group (Prasat Tao, guarded by sandstone lions), and South Group (Prasat Yeay Poan).',
              km: 'កំណត់ត្រារាជវង្សថាំងរបស់ចិនបានពិពណ៌នាទីក្រុងឦសានបុរៈថាជាមហានគរដែលមានប្រជាជនជាង ២០.០០០ គ្រួសារ មានសាលសវនាការដ៏ធំដែលព្រះមហាក្សត្រគង់ប្រជុំរៀងរាល់បីថ្ងៃម្តងដោយពាក់មកុដមាស និងគុជខ្យង អមដោយមន្ត្រី និងកងអង្គរក្ស។ សព្វថ្ងៃនេះ តំបន់បុរាណវិទ្យាសំបូរព្រៃគុកទំហំប្រមាណ ២៥ គីឡូម៉ែត្រការ៉េ ដែលត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO នៅខែកក្កដា ឆ្នាំ ២០១៧ រក្សាទុកទាំងតំបន់ទីក្រុងមានកំពែងនៅខាងលិច និងក្រុមប្រាសាទធំៗបីនៅខាងកើត៖ ក្រុមខាងជើង (ប្រាសាទសំបូរ) ក្រុមកណ្តាល (ប្រាសាទតោ ដែលមានរូបតោថ្មភក់ឈរយាម) និងក្រុមខាងត្បូង (ប្រាសាទយាយព័ន្ធ)។',
            },
          ],
        },
        {
          id: 'octagonal-brick-engineering',
          heading: {
            en: 'Octagonal Towers and the Birth of the Sambor Prei Kuk Style',
            km: 'ប្រាង្គប្រាំបីជ្រុង និងកំណើតនៃរចនាបថសំបូរព្រៃគុក',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['unesco-sambor', 'efeo-khmer-history'],
          glossaryTermIds: ['prasat', 'lintel', 'pediment', 'sandstone'],
          relatedLandmarkIds: ['sambor-prei-kuk'],
          relatedProvinceIds: ['kampong-thom'],
          paragraphs: [
            {
              en: 'Over 100 brick sanctuaries survive across Sambor Prei Kuk, constructed with finely ground red bricks laid with almost invisible joints using an organic plant-resin mortar, framed by carved sandstone doorways, colonnettes, and lintels. Among the site’s most distinctive treasures are roughly ten to eleven octagonal brick towers—an extraordinary geometric plan inspired by classical Indian architectural treatises (vastushastra) and virtually unmatched elsewhere in Southeast Asia. Their outer brick walls feature miniature "flying palace" reliefs (kudu/vimana medallions) housing serene celestial figures.',
              km: 'ប្រាសាទឥដ្ឋជាង ១០០ នៅតែឈររឹងមាំនៅសំបូរព្រៃគុក សាងសង់ដោយឥដ្ឋក្រហមដុសរាបស្មើភ្ជាប់គ្នាស្ទើរតែមើលមិនឃើញថ្នេរដោយប្រើជ័រធម្មជាតិ អមដោយស៊ុមទ្វារ សសរពេជ្រ និងផ្ដែថ្មភក់ឆ្លាក់យ៉ាងល្អិតល្អន់។ ក្នុងចំណោមសម្បត្តិស្ថាបត្យកម្មដ៏លេចធ្លោបំផុតគឺប្រាង្គឥដ្ឋរាងប្រាំបីជ្រុងប្រមាណ ១០ ទៅ ១១ ប្រាង្គ ដែលជាប្លង់ធរណីមាត្រដ៏កម្របំផុតនៅអាស៊ីអាគ្នេយ៍។ នៅលើជញ្ជាំងឥដ្ឋខាងក្រៅ មានចម្លាក់ «វិមានហោះ» ដ៏ប្រណីតដែលមានរូបទេវតានៅខាងក្នុង។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Sambor Prei Kuk (Isanapura) was inscribed on the UNESCO World Heritage List in 2017 as the 7th-century Chenla capital.',
          km: 'សំបូរព្រៃគុក (ឦសានបុរៈ) ត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO នៅឆ្នាំ ២០១៧ ជារាជធានីចេនឡាសតវត្សទី ៧។',
        },
        {
          en: 'Its octagonal brick towers and carved sandstone lintels directly shaped later Angkorian architectural design.',
          km: 'ប្រាង្គឥដ្ឋប្រាំបីជ្រុង និងផ្ដែថ្មភក់ឆ្លាក់របស់សំបូរព្រៃគុក បានត្រួសត្រាយផ្លូវផ្ទាល់ដល់ស្ថាបត្យកម្មសម័យអង្គរ។',
        },
      ],
    },
    {
      id: 'old-khmer-inscriptions-and-society',
      number: 2,
      title: {
        en: 'Old Khmer Epigraphy, Local Chiefdoms, and the Road to Angkor',
        km: 'សិលាចារឹកខ្មែរបុរាណ សង្គមមូលដ្ឋាន និងផ្លូវឈានទៅរកអង្គរ',
      },
      subtitle: {
        en: 'Inscription K.557/600 (611 CE), the pon chiefs, Jayavarman I, and questioning the "Land/Water Chenla" division',
        km: 'សិលាចារឹក K.557/600 (គ.ស. ៦១១) ឋានៈ «ពញ» ព្រះបាទជ័យវរ្ម័នទី១ និងការពិនិត្យឡើងវិញអំពីចេនឡាដីគោក-ចេនឡាទឹកលិច',
      },
      quickOverview: {
        en: 'Pre-Angkorian stone inscriptions—beginning with the 611 CE stele K.557/600 from Angkor Borei—document temple endowments, rice fields, hereditary local chiefs (pon), and female donors, revealing a complex indigenous society transitioning toward Angkor.',
        km: 'សិលាចារឹកថ្មសម័យមុនអង្គរ ចាប់ផ្តើមពីសិលាចារឹក K.557/600 ឆ្នាំ ៦១១ នៅអង្គរបុរី បានកត់ត្រាការបរិច្ចាគដល់ប្រាសាទ វាលស្រែ ឋានៈមេដឹកនាំមូលដ្ឋាន (ពញ) និងអ្នកបរិច្ចាគស្ត្រី ដែលបង្ហាញពីសង្គមខ្មែរដ៏រឹងមាំមុនសម័យអង្គរ។',
      },
      sourceIds: ['cik-efeo', 'chandler-vickery-history', 'efeo-khmer-history'],
      relatedFigureIds: ['jayavarman-i', 'jayadevi'],
      relatedInscriptionIds: ['k-600', 'k-149'],
      relatedEventIds: ['evt-k600-oldest-khmer', 'evt-jayavarman-i-reign'],
      sections: [
        {
          id: 'oldest-dated-khmer',
          heading: {
            en: '611 CE: The Oldest Dated Inscription in the Khmer Language',
            km: 'គ.ស. ៦១១៖ សិលាចារឹកភាសាខ្មែរមានកាលបរិច្ឆេទចំណាស់ជាងគេបំផុត',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['cik-efeo', 'efeo-khmer-history'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['phnom-da'],
          relatedProvinceIds: ['takeo'],
          paragraphs: [
            {
              en: 'Dated to Śaka year 533 (611 CE) and discovered at Angkor Borei, inscription K.557/600 is the oldest extant dated inscription written in Old Khmer. Remarkably, while Sanskrit inscriptions of the same era praised kings and Hindu deities in ornate verse, Old Khmer inscriptions like K.557/600 served practical legal and administrative purposes: recording gifts of rice paddies, cattle, coconut groves, textiles, and temple personnel made by local notables (bearing the pre-Angkorian title pon) to temple foundations. More than 200 pre-Angkorian inscriptions survive, offering an unmatched window into early Cambodian rural economics, kinship, and religious devotion.',
              km: 'ចារឹកក្នុងមហាសករាជ ៥៣៣ (ត្រូវនឹង គ.ស. ៦១១) និងរកឃើញនៅអង្គរបុរី សិលាចារឹកលេខ K.557/600 គឺជាសិលាចារឹកភាសាខ្មែរបុរាណដែលមានកាលបរិច្ឆេទចំណាស់ជាងគេបំផុត។ គួរឱ្យចាប់អារម្មណ៍ ខណៈសិលាចារឹកសំស្ក្រឹតច្រើនសរសើរព្រះមហាក្សត្រ និងទេពនិករជាកំណាព្យ សិលាចារឹកភាសាខ្មែរបុរាណដូចជា K.557/600 ត្រូវបានប្រើសម្រាប់កិច្ចការរដ្ឋបាល និងច្បាប់ជាក់ស្តែង ដូចជាការកត់ត្រាការបរិច្ចាគដីស្រែ គោក្របី ចម្ការដូង និងអ្នកបម្រើប្រាសាទដោយមេដឹកនាំមូលដ្ឋាន (មានងារថា «ពញ»)។ សិលាចារឹកមុនអង្គរជាង ២០០ ផ្ទាំងនៅសេសសល់ ផ្តល់ជាបង្អួចដ៏មានតម្លៃដើម្បីស្វែងយល់ពីសេដ្ឋកិច្ចជនបទ និងសង្គមខ្មែរបុរាណ។',
            },
          ],
        },
        {
          id: 'land-water-chenla-reassessment',
          heading: {
            en: 'Jayavarman I, Queen Jayadevi, and Reassessing the 8th Century',
            km: 'ព្រះបាទជ័យវរ្ម័នទី១ ព្រះនាងជ័យទេវី និងការពិនិត្យឡើងវិញនាសតវត្សទី ៨',
          },
          evidenceLevel: 'scholarly-debate',
          uncertaintyNote: {
            en: 'Older textbooks often portrayed 8th-century Cambodia as split neatly into two rival states ("Land Chenla" and "Water Chenla"). Epigraphic research by Michael Vickery and Claude Jacques shows instead a mosaic of multiple autonomous principalities.',
            km: 'សៀវភៅសិក្សាចាស់ៗច្រើនបង្ហាញថាកម្ពុជានាសតវត្សទី ៨ ចែកជាពីររដ្ឋដាច់ស្រឡះ (ចេនឡាដីគោក និងចេនឡាទឹកលិច)។ ការសិក្សាសិលាចារឹករបស់ ម៉ៃឃើល វីកឃើរី និង ក្លូដ ហ្សាក់ បង្ហាញថាជាការពិតមានក្សត្របុរីឯករាជ្យជាច្រើន។',
          },
          sourceIds: ['chandler-vickery-history', 'cik-efeo'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['ak-yum'],
          relatedProvinceIds: ['siem-reap', 'kampong-thom'],
          paragraphs: [
            {
              en: 'Under King Jayavarman I (r. c. 657–681 CE), royal authority expanded across much of central and southern Cambodia, gradually replacing autonomous pon chiefs with royal officials (mratan) and tightening central land administration. Following his death without a documented male heir, his daughter Queen Jayadevi ruled in the Angkor region around 713 CE—leaving a poignant inscription near the future site of the West Baray (where the brick pyramid of Ak Yum already stood) lamenting political turmoil while founding sanctuaries in her own right.',
              km: 'ក្នុងរជ្ជកាលព្រះបាទជ័យវរ្ម័នទី១ (សោយរាជ្យប្រហែល គ.ស. ៦៥៧–៦៨១) អំណាចរាជការបានពង្រីកពាសពេញតំបន់កណ្តាល និងភាគខាងត្បូងកម្ពុជា ដោយជំនួសមេដឹកនាំមូលដ្ឋានបន្តិចម្តងៗដោយមន្ត្រីរាជការ (ម្រតាញ)។ បន្ទាប់ពីព្រះអង្គសោយទិវង្គតដោយគ្មានរាជបុត្រស្នងរាជ្យ ព្រះរាជធីតាព្រះនាម ព្រះនាងជ័យទេវី បានគ្រប់គ្រងនៅតំបន់អង្គរប្រមាណឆ្នាំ ៧១៣ ដោយបន្សល់សិលាចារឹកនៅក្បែរតំបន់បារាយណ៍ខាងលិច (ជាទីដែលប្រាសាទអកយំមានវត្តមានរួចហើយ)។',
            },
            {
              en: 'Although Chinese Tang records reported that Chenla divided after 706 CE into "Land Chenla" (northern uplands) and "Water Chenla" (southern river plains), contemporary Khmer epigraphy reveals a more nuanced landscape of several regional polities—such as Aninditapura, Shambhupura (modern Sambor in Kratie), and Vyadhapura—linked by marriage alliances and temple networks. Out of this dynamic eighth-century political tapestry, a prince named Jayavarman II would emerge around 790–802 CE to forge the unified Khmer Empire.',
              km: 'ទោះបីជាកំណត់ត្រារាជវង្សថាំងរបស់ចិនរាយការណ៍ថាចេនឡាបានបែកជា «ចេនឡាដីគោក» និង «ចេនឡាទឹកលិច» ក្រោយឆ្នាំ ៧០៦ ក៏ដោយ សិលាចារឹកខ្មែរសម័យនោះបង្ហាញនូវរូបភាពលម្អិតជាងនេះ គឺការមាននគរតំបន់ជាច្រើនដូចជា អនិន្ទិតបុរៈ សម្ភុបុរៈ (សំបូរ ខេត្តក្រចេះ) និងវ្យាធបុរៈ ដែលភ្ជាប់គ្នាតាមសម្ព័ន្ធភាពអាពាហ៍ពិពាហ៍ និងបណ្តាញប្រាសាទ។ ចេញពីផ្ទៃនយោបាយសតវត្សទី ៨ នេះហើយ ដែលព្រះបាទជ័យវរ្ម័នទី២ នឹងលេចឡើងនៅចន្លោះឆ្នាំ ៧៩០–៨០២ ដើម្បីស្ថាបនាអាណាចក្រខ្មែរដ៏រួបរួម។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Stele K.557/600 (611 CE, Angkor Borei) is the oldest dated inscription in the Khmer language.',
          km: 'សិលាចារឹក K.557/600 (គ.ស. ៦១១ អង្គរបុរី) គឺជាសិលាចារឹកភាសាខ្មែរមានកាលបរិច្ឆេទចំណាស់បំផុត។',
        },
        {
          en: 'Queen Jayadevi ruled the Angkor region around 713 CE, decades before Jayavarman II proclaimed the Angkorian empire.',
          km: 'ព្រះនាងជ័យទេវីបានគ្រប់គ្រងតំបន់អង្គរប្រមាណ គ.ស. ៧១៣ មុនពេលព្រះបាទជ័យវរ្ម័នទី២ ប្រកាសឯករាជ្យអាណាចក្រអង្គរ។',
        },
      ],
    },
  ],
};
