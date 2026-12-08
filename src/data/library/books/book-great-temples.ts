import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_GREAT_TEMPLES: DigitalBook = {
  id: 'book-great-temples',
  bookNumber: 'Architectural Compendium',
  collectionId: 'temples-architecture',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Great Temples of Cambodia Beyond Angkor Wat',
    km: 'មហាប្រាសាទបុរាណកម្ពុជាក្រៅពីអង្គរវត្ត',
  },
  subtitle: {
    en: 'Individually researched histories of Bayon, Angkor Thom, Ta Prohm, Preah Khan, Banteay Srei, Baphuon, Roluos, Koh Ker, Preah Vihear, Banteay Chhmar, Beng Mealea, and Phnom Chisor',
    km: 'ប្រវត្តិសិក្សាលម្អិតនៃប្រាសាទបាយ័ន អង្គរធំ តាព្រហ្ម ព្រះខ័ន បន្ទាយស្រី បាពួន ក្រុមរលួស កោះកេរ ព្រះវិហារ បន្ទាយឆ្មារ បឹងមាលា និងភ្នំជីសូរ',
  },
  introduction: {
    en: 'While Angkor Wat rightly stands as Cambodia’s architectural icon, over a thousand documented ancient sanctuaries dot the Cambodian landscape—each reflecting a unique king, patron, religious devotion, regional sandstone or brick tradition, and conservation story. This compendium explores Cambodia’s greatest temples outside Angkor Wat in individual architectural and historical depth, spanning cliff-top sanctuaries on the Dângrêk escarpment, pyramid capitals in Preah Vihear, monastic universities in Angkor, and southern hilltop shrines.',
    km: 'ខណៈអង្គរវត្តជានិមិត្តរូបដ៏ឧត្តុង្គឧត្តម ប្រាសាទបុរាណជាងមួយពាន់កន្លែងផ្សេងទៀតបានរាយប៉ាយពាសពេញទឹកដីកម្ពុជា ដោយប្រាសាទនីមួយៗឆ្លុះបញ្ចាំងពីព្រះមហាក្សត្រ សាសនា សម្ភារៈសំណង់ និងរឿងរ៉ាវអភិរក្សផ្ទាល់ខ្លួន។ សៀវភៅនេះសិក្សាស៊ីជម្រៅដាច់ដោយឡែកពីមហាប្រាសាទសំខាន់ៗរបស់កម្ពុជា ចាប់ពីប្រាសាទលើជ្រលងភ្នំដងរែក រហូតដល់ប្រាសាទប្រាំពីរជាន់កោះកេរ មហាវិទ្យាល័យពុទ្ធសាសនាតាព្រហ្ម-ព្រះខ័ន និងប្រាសាទភ្នំភាគខាងត្បូង។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'preah-vihear-temple' },
  coverAccent: '#824c2e',
  periodIds: ['early-angkor', 'classical-angkor', 'bayon-late-angkor'],
  relatedProvinceIds: ['siem-reap', 'preah-vihear', 'banteay-meanchey', 'takeo', 'kampong-thom'],
  relatedLandmarkIds: ['bayon', 'ta-prohm', 'preah-khan', 'banteay-srei', 'baphuon', 'bakong', 'koh-ker', 'preah-vihear-temple', 'banteay-chhmar', 'beng-mealea', 'phnom-chisor'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['unesco-angkor', 'unesco-preah-vihear', 'unesco-koh-ker', 'unesco-tentative-kh', 'apsara-authority', 'cik-efeo'],
  chapters: [
    {
      id: 'bayon-angkor-thom-ta-prohm-preah-khan',
      number: 1,
      title: {
        en: 'Bayon, Angkor Thom, Ta Prohm, and Preah Khan: Jayavarman VII’s Sacred Landscape',
        km: 'បាយ័ន អង្គរធំ តាព្រហ្ម និងព្រះខ័ន៖ មរតកពិសិដ្ឋនៃព្រះបាទជ័យវរ្ម័នទី៧',
      },
      subtitle: {
        en: 'Serene face-towers, monastic cities housing tens of thousands, and silk-cotton tree roots',
        km: 'ប្រាង្គមុខព្រហ្ម-ពោធិសត្វ ទីក្រុងវត្តអារាម និងឫសដើមស្ពុងឱបប្រាសាទ',
      },
      quickOverview: {
        en: 'Built around 1181–1218 CE, Jayavarman VII’s Mahayana Buddhist ensemble reshaped Angkor: the Bayon’s ~37–54 face-towers stood at the exact geometric center of 9 km² Angkor Thom, while Ta Prohm (1186) and Preah Khan (1191) operated as vast monastic universities.',
        km: 'សាងសង់ប្រហែលឆ្នាំ ១១៨១–១២១៨ ប្រាសាទពុទ្ធសាសនាមហាយានរបស់ព្រះបាទជ័យវរ្ម័នទី៧ រួមមានប្រាសាទបាយ័ននៅចំកណ្តាលអង្គរធំ (៩ គ.ម.²) និងមហាវិទ្យាល័យពុទ្ធសាសនា តាព្រហ្ម (១១៨៦) និងព្រះខ័ន (១១៩១)។',
      },
      mapFocus: {
        label: { en: 'Bayon, Ta Prohm & Preah Khan, Siem Reap', km: 'បាយ័ន តាព្រហ្ម និងព្រះខ័ន ខេត្តសៀមរាប' },
        coordinates: [103.875, 13.442],
        zoom: 12.5,
        provinceId: 'siem-reap',
        landmarkId: 'bayon',
      },
      sourceIds: ['unesco-angkor', 'apsara-authority', 'cik-efeo'],
      relatedFigureIds: ['jayavarman-vii'],
      relatedInscriptionIds: ['k-273', 'k-908'],
      relatedEventIds: ['evt-1181-jayavarman-vii'],
      sections: [
        {
          id: 'bayon-and-monasteries',
          heading: {
            en: 'The Face-Towers of Bayon and the Living Universities of Ta Prohm & Preah Khan',
            km: 'ប្រាង្គមុខបួននៃបាយ័ន និងមហាវិទ្យាល័យតាព្រហ្ម និងព្រះខ័ន',
          },
          evidenceLevel: 'established-evidence',
          uncertaintyNote: {
            en: 'Art historians continue to discuss whether the serene giant faces of the Bayon depict the Bodhisattva Avalokiteshvara (Lokeshvara), a synthesized portrait of Jayavarman VII as compassionate ruler, Brahma, or provincial guardian deities—likely uniting royal and bodhisattva symbolism.',
            km: 'អ្នកប្រវត្តិសាស្ត្រសិល្បៈពិភាក្សាថា ព្រះភ័ក្ត្រដ៏ស្ងប់ស្ងាត់នៅបាយ័នតំណាងឱ្យព្រះពោធិសត្វលោកេស្វរៈ ព្រះភ័ក្ត្រព្រះបាទជ័យវរ្ម័នទី៧ ឬព្រះព្រហ្ម ដែលទំនងជានិមិត្តរូបរួមគ្នារវាងពោធិសត្វ និងព្រះមហាក្សត្រប្រកបដោយមេត្តាធម៌។',
          },
          sourceIds: ['apsara-authority', 'cik-efeo'],
          glossaryTermIds: ['gopura', 'bas-relief', 'gallery'],
          relatedLandmarkIds: ['bayon', 'ta-prohm', 'preah-khan', 'neak-pean'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Positioned at the precise crossroads of Angkor Thom’s 3-by-3-kilometer walled capital, the Bayon evolved through multiple construction phases into a forest of sandstone face-towers gazing serenely toward the four cardinal directions. Its outer gallery preserves 1,200 meters of unique historical and daily-life reliefs—from the naval battle on Tonle Sap against Cham war canoes to market cooks, childbirth, chess players, and traveling acrobats. In 1933, French archaeologist Georges Trouvé excavated the deep central shaft of the Bayon and recovered a shattered 3.6-meter seated Buddha sheltered by the serpent Mucalinda, later reassembled and now venerated at Vihear Prampil Loveng.',
              km: 'ស្ថិតនៅចំកណ្តាលទីក្រុងអង្គរធំទំហំ ៣ × ៣ គីឡូម៉ែត្រ ប្រាសាទបាយ័នមានប្រាង្គមុខបួនញញឹមយ៉ាងស្ងប់ស្ងាត់បែរទៅទិសទាំងបួន។ ថែវខាងក្រៅមានចម្លាក់ប្រវែង ១.២០០ ម៉ែត្រ បង្ហាញទាំងចម្បាំងជើងទឹកលើបឹងទន្លេសាប និងជីវភាពរាស្ត្រសាមញ្ញ។ នៅឆ្នាំ ១៩៣៣ បុរាណវិទូ ហ្សក ទ្រូវេ (Georges Trouvé) បានរកឃើញព្រះពុទ្ធបដិមាប្រក់នាគកម្ពស់ ៣,៦ ម៉ែត្រនៅក្នុងអណ្តូងកណ្តាលប្រាសាទបាយ័ន។',
            },
            {
              en: 'East and north of Angkor Thom stand Jayavarman VII’s twin monastic cities. Ta Prohm (ancient Rajavihara, consecrated 1186 CE) is documented by stele K.273 as supporting 12,640 resident priests, dancers, and attendants supplied by 3,140 surrounding villages; deliberately preserved by early conservators in a controlled state of harmony with towering silk-cotton (Ceiba pentandra) and strangler-fig roots, it remains one of the world’s most evocative heritage sites. Preah Khan (ancient Nagarajayashri, consecrated 1191 CE, stele K.908) was even larger—housing 97,840 registered staff and villagers, a two-story columned pavilion unique in Khmer architecture, and shrines dedicated to Buddhism, Shiva, Vishnu, and royal ancestors.',
              km: 'នៅខាងកើត និងខាងជើងអង្គរធំ គឺប្រាសាទវត្តអារាមដ៏ធំពីរ៖ ប្រាសាទតាព្រហ្ម (រាជវិហារ គ.ស. ១១៨៦ សិលាចារឹក K.273) មានអ្នកស្នាក់នៅ ១២.៦៤០ នាក់ និងភូមិចំណុះ ៣.១៤០ ភូមិ ដែលត្រូវបានអភិរក្សរក្សាទុកដើមស្ពុង និងដើមជ្រៃឱបថ្មយ៉ាងអស្ចារ្យ។ ប្រាសាទព្រះខ័ន (នគរជ័យស្រី គ.ស. ១១៩១ សិលាចារឹក K.908) កាន់តែធំជាងនេះ ដោយមានបុគ្គលិក និងភូមិចំណុះសរុប ៩៧.៨៤០ នាក់ និងសាលសសរមូលពីរជាន់ដ៏ពិសេសតែមួយគត់ក្នុងស្ថាបត្យកម្មខ្មែរ។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Stele K.273 (Ta Prohm, 1186) and K.908 (Preah Khan, 1191) preserve extraordinary economic data on Angkorian monastic cities.',
          km: 'សិលាចារឹក K.273 (តាព្រហ្ម) និង K.908 (ព្រះខ័ន) រក្សាទុកទិន្នន័យសេដ្ឋកិច្ចដ៏លម្អិតនៃទីក្រុងវត្តអារាមអង្គរ។',
        },
      ],
    },
    {
      id: 'banteay-srei-baphuon-roluos-mebon',
      number: 2,
      title: {
        en: 'Banteay Srei, Baphuon, Phnom Bakheng, Roluos, Pre Rup & Ta Keo',
        km: 'បន្ទាយស្រី បាពួន ភ្នំបាខែង ក្រុមរលួស ប្រែរូប និងតាកែវ',
      },
      subtitle: {
        en: 'From 9th-century brick-and-sandstone pioneers at Roluos to miniature pink-sandstone perfection and the giant Baphuon restoration',
        km: 'ពីប្រាសាទត្រួសត្រាយសតវត្សទី ៩ នៅរលួស ដល់ចម្លាក់ថ្មភក់ផ្កាឈូកបន្ទាយស្រី និងការផ្គុំប្រាសាទបាពួនឡើងវិញ',
      },
      quickOverview: {
        en: 'Tracing the architectural evolution of Angkor: Bakong, Preah Ko, and Lolei (Roluos, 879–893); Phnom Bakheng (c. 900); East Mebon and Pre Rup (952–961); miniature pink-sandstone Banteay Srei (967); austere all-sandstone Ta Keo (c. 1000); and the monumental 300,000-block Baphuon (c. 1060).',
        km: 'តាមដានការវិវត្តស្ថាបត្យកម្មអង្គរ៖ បាគង ព្រះគោ និងលលៃ (រលួស ៨៧៩–៨៩៣) ភ្នំបាខែង (ប្រហែល ៩០០) មេបុណ្យខាងកើត-ប្រែរូប (៩៥២–៩៦១) បន្ទាយស្រី (៩៦៧) តាកែវ (ប្រហែល ១០០០) និងបាពួន (ប្រហែល ១០៦០)។',
      },
      mapFocus: {
        label: { en: 'Banteay Srei, Siem Reap', km: 'ប្រាសាទបន្ទាយស្រី ខេត្តសៀមរាប' },
        coordinates: [103.963, 13.599],
        zoom: 13.5,
        provinceId: 'siem-reap',
        landmarkId: 'banteay-srei',
      },
      sourceIds: ['unesco-angkor', 'apsara-authority', 'efeo-khmer-history'],
      relatedFigureIds: ['indravarman-i', 'yasovarman-i', 'rajendravarman-ii', 'henri-marchal'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-881-bakong', 'evt-967-banteay-srei', 'evt-1931-banteay-srei-anastylosis'],
      sections: [
        {
          id: 'evolution-across-two-centuries',
          heading: {
            en: 'Two Centuries of Structural & Artistic Experimentation',
            km: 'ពីរសតវត្សនៃការពិសោធន៍ស្ថាបត្យកម្ម និងសិល្បៈ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['apsara-authority', 'efeo-khmer-history'],
          glossaryTermIds: ['prasat', 'pediment', 'lintel', 'sandstone', 'laterite'],
          relatedLandmarkIds: ['banteay-srei', 'baphuon', 'bakong', 'preah-ko', 'lolei', 'phnom-bakheng', 'east-mebon', 'pre-rup', 'ta-keo'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Nowhere is the rapid creative evolution of Khmer architecture clearer than across Angkor’s ninth- to eleventh-century monuments. At Roluos, Preah Ko (879 CE) perfected stucco-dressed brick towers, Bakong (881 CE) introduced the stepped sandstone pyramid, and Lolei (893 CE) placed four ancestral towers on an island inside Indratataka baray. Soon after, Yasovarman I crowned the natural hill of Phnom Bakheng with 109 towers arranged in complex astronomical symmetry (33 visible from any cardinal direction, symbolizing the 33 gods of Mount Meru). Under Rajendravarman II, East Mebon (952 CE, adorned with monolithic sandstone elephants) and Pre Rup (961 CE) combined red brick towers on laterite pyramids.',
              km: 'ការវិវត្តច្នៃប្រឌិតដ៏ឆាប់រហ័សនៃស្ថាបត្យកម្មខ្មែរលេចឡើងច្បាស់នៅតាមប្រាសាទសតវត្សទី ៩ ដល់ទី ១១។ នៅរលួស ប្រាសាទព្រះគោ (៨៧៩) មានប្រាង្គឥដ្ឋដ៏ល្អ ប្រាសាទបាគង (៨៨១) ជាប្រាសាទភ្នំថ្មភក់ដំបូង និងលលៃ (៨៩៣) ឈរលើកោះក្នុងបារាយណ៍។ បន្ទាប់មក ភ្នំបាខែងមានប្រាង្គ ១០៩ តាមតារាសាស្ត្រ ហើយប្រាសាទមេបុណ្យខាងកើត (៩៥២) និងប្រែរូប (៩៦១) ផ្សំប្រាង្គឥដ្ឋលើខឿនថ្មបាយក្រៀម។',
            },
            {
              en: 'In 967 CE, the Brahmin royal tutor Yajnavaraha consecrated Tribhuvanamaheshvara—known affectionately today as Banteay Srei ("Citadel of Beauty/Women")—25 km northeast of Angkor. Built from hard, fine-grained pinkish sandstone that allowed almost woodcarving-like relief depth, its miniature pediments narrate scenes from the Ramayana and Shiva mythology in breathtaking three-dimensional crispness. By c. 1000 CE, Jayavarman V’s unfinished Ta Keo became the first major temple-mountain built entirely of sandstone, paving the way for Udayadityavarman II’s colossal Baphuon (c. 1060 CE)—whose dramatic 1960–2011 EFEO/APSARA anastylosis reassembled roughly 300,000 numbered sandstone blocks (the world’s largest 3D jigsaw puzzle) after war interrupted the project in the 1970s.',
              km: 'នៅឆ្នាំ ៩៦៧ ព្រាហ្មណ៍យជ្ញវរាហៈ បានកសាងប្រាសាទបន្ទាយស្រីពីថ្មភក់ពណ៌ផ្កាឈូករឹងល្អិត ដែលអនុញ្ញាតឱ្យជាងឆ្លាក់ហោជាងរឿងទេវកថាបានជ្រៅ និងច្បាស់ដូចចម្លាក់ឈើ។ ប្រហែលឆ្នាំ ១០០០ ប្រាសាទតាកែវក្លាយជាប្រាសាទភ្នំសង់ពីថ្មភក់សុទ្ធដំបូង មុនឈានដល់ប្រាសាទបាពួនដ៏ធំមហិមា (ប្រហែល ១០៦០) ដែលត្រូវបានជួសជុលផ្គុំថ្មភក់ប្រមាណ ៣០០.០០០ ដុំឡើងវិញដោយជោគជ័យពីឆ្នាំ ១៩៦០ ដល់ ២០១១។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Banteay Srei (967 CE) was commissioned not by a king, but by the learned Brahmin counselor Yajnavaraha.',
          km: 'ប្រាសាទបន្ទាយស្រី (៩៦៧) ត្រូវបានកសាងដោយព្រាហ្មណ៍រាជគ្រូ យជ្ញវរាហៈ មិនមែនដោយព្រះមហាក្សត្រផ្ទាល់ទេ។',
        },
        {
          en: 'Baphuon’s restoration (1960–2011) reassembled ~300,000 sandstone blocks after archives were lost during the 1970s conflict.',
          km: 'ការជួសជុលប្រាសាទបាពួន (១៩៦០–២០១១) បានផ្គុំដុំថ្មភក់ប្រមាណ ៣០០.០០០ ដុំឡើងវិញ។',
        },
      ],
    },
    {
      id: 'provincial-monuments-preah-vihear-koh-ker-banteay-chhmar',
      number: 3,
      title: {
        en: 'Provincial Masterpieces: Koh Ker, Preah Vihear, Banteay Chhmar, Beng Mealea & Phnom Chisor',
        km: 'មហាប្រាសាទតាមបណ្តាខេត្ត៖ កោះកេរ ព្រះវិហារ បន្ទាយឆ្មារ បឹងមាលា និងភ្នំជីសូរ',
      },
      subtitle: {
        en: 'Monumental sanctuaries across Preah Vihear, Banteay Meanchey, Siem Reap’s eastern frontier, and Takeo',
        km: 'បូជនីយដ្ឋានដ៏អស្ចារ្យនៅខេត្តព្រះវិហារ បន្ទាយមានជ័យ ភាគខាងកើតសៀមរាប និងខេត្តតាកែវ',
      },
      quickOverview: {
        en: 'Beyond the central Angkor plain rise equally extraordinary imperial sanctuaries: the 7-tier pyramid of Koh Ker (UNESCO 2023), the 800-meter cliff-top axial marvel of Preah Vihear (UNESCO 2008), Banteay Chhmar’s multi-armed Lokeshvara reliefs, sprawling jungle-clad Beng Mealea, and hilltop Phnom Chisor.',
        km: 'ក្រៅពីវាលទំនាបអង្គរកណ្តាល មានមហាប្រាសាទដ៏អស្ចារ្យដូចជា៖ កោះកេរ (UNESCO ២០២៣) ប្រាសាទព្រះវិហារលើកំពូលភ្នំដងរែក (UNESCO ២០០៨) បន្ទាយឆ្មារ បឹងមាលា និងប្រាសាទភ្នំជីសូរ។',
      },
      mapFocus: {
        label: { en: 'Temple of Preah Vihear, Dângrêk Escarpment', km: 'ប្រាសាទព្រះវិហារ ជួរភ្នំដងរែក' },
        coordinates: [104.680, 14.391],
        zoom: 13,
        provinceId: 'preah-vihear',
        landmarkId: 'preah-vihear-temple',
      },
      sourceIds: ['unesco-preah-vihear', 'unesco-koh-ker', 'unesco-tentative-kh', 'apsara-authority'],
      relatedFigureIds: ['jayavarman-iv', 'suryavarman-i', 'suryavarman-ii', 'jayavarman-vii'],
      relatedInscriptionIds: ['k-380'],
      relatedEventIds: ['evt-928-koh-ker', 'evt-2008-preah-vihear-unesco', 'evt-2023-koh-ker-unesco'],
      sections: [
        {
          id: 'four-great-provincial-sites',
          heading: {
            en: 'Engineering Across Mountain Cliffs, Jungles, and Distant Frontiers',
            km: 'វិស្វកម្មលើជ្រលងភ្នំ ព្រៃជ្រៅ និងដែនដីចុងអាណាចក្រ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['unesco-preah-vihear', 'unesco-koh-ker', 'unesco-tentative-kh'],
          glossaryTermIds: ['gopura', 'prasat', 'naga-balustrade', 'bas-relief'],
          relatedLandmarkIds: ['preah-vihear-temple', 'koh-ker', 'banteay-chhmar', 'beng-mealea', 'phnom-chisor'],
          relatedProvinceIds: ['preah-vihear', 'banteay-meanchey', 'siem-reap', 'takeo'],
          paragraphs: [
            {
              en: 'Perched dramatically 525 meters above the Cambodian plains on the Pey Tadi cliff of the Dângrêk Mountains, the Temple of Preah Vihear (inscribed UNESCO World Heritage in 2008) abandons the usual concentric rectangle for a breathtaking 800-meter linear ascent through five monumental gopuras linked by stepped causeways. Dedicated to Shiva as Shikhareshvara ("Lord of the Summit"), its surviving sandstone architecture spans three centuries—from Yasovarman I through Suryavarman I (inscription K.380) and Suryavarman II—harmonizing human craftsmanship with one of Southeast Asia’s most dramatic mountain panoramas.',
              km: 'ស្ថិតនៅកម្ពស់ ៥២៥ ម៉ែត្រលើកំពូលពយតាឌីនៃជួរភ្នំដងរែក ប្រាសាទព្រះវិហារ (បេតិកភណ្ឌពិភពលោក UNESCO ឆ្នាំ ២០០៨) មានប្លង់ជាខ្សែបន្ទាត់ត្រង់ប្រវែង ៨០០ ម៉ែត្រឆ្លងកាត់គោបុរៈធំៗប្រាំតភ្ជាប់ដោយផ្លូវហាល។ ឧទ្ទិសដល់ព្រះសិវៈ «សិខរេស្វរៈ» (ម្ចាស់នៃកំពូលភ្នំ) សំណង់ថ្មភក់ដ៏វិចិត្រនេះសាងសង់បន្តបន្ទាប់អស់បីសតវត្ស ពីព្រះបាទយសោវរ្ម័នទី១ ព្រះបាទសូរ្យវរ្ម័នទី១ រហូតដល់ព្រះបាទសូរ្យវរ្ម័នទី២។',
            },
            {
              en: 'In northwestern Banteay Meanchey Province, Jayavarman VII built Banteay Chhmar—one of the largest complexes of the entire empire, famed for its soaring bas-reliefs of multi-armed Avalokiteshvara and epic battles against Cham armies, now on Cambodia’s UNESCO Tentative List alongside Beng Mealea (a sprawling 12th-century sandstone complex 40 km east of Angkor sharing Angkor Wat’s floor plan amid towering forest) and Phnom Chisor (Suryavarman I’s 11th-century hilltop brick-and-laterite sanctuary in Takeo Province aligned eastward toward its lower plain temple of Sen Roveang and sacred pond Tonle Om). Meanwhile, Koh Ker in Preah Vihear Province—inscribed as Cambodia’s fourth UNESCO World Heritage site in September 2023—preserves over 120 monuments around the 36-meter seven-tiered pyramid of Prasat Thom.',
              km: 'នៅខេត្តបន្ទាយមានជ័យ ព្រះបាទជ័យវរ្ម័នទី៧ បានកសាងប្រាសាទបន្ទាយឆ្មារដ៏ធំល្វឹងល្វើយ ល្បីល្បាញដោយចម្លាក់ព្រះពោធិសត្វលោកេស្វរៈមានព្រះហស្តច្រើន ដែលស្ថិតក្នុងបញ្ជីត្រៀម UNESCO រួមជាមួយប្រាសាទបឹងមាលា (មានប្លង់ស្រដៀងអង្គរវត្តនៅកណ្តាលព្រៃ) និងប្រាសាទភ្នំជីសូរ (សតវត្សទី ១១ ក្នុងខេត្តតាកែវ)។ ចំណែកតំបន់ប្រាសាទកោះកេរ (ចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO នៅខែកញ្ញា ឆ្នាំ ២០២៣) រក្សាប្រាសាទជាង ១២០ ជុំវិញប្រាសាទធំ ៧ ជាន់។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Preah Vihear (UNESCO 2008) stretches 800 meters uphill across five gopuras on the Dângrêk cliff.',
          km: 'ប្រាសាទព្រះវិហារ (UNESCO ២០០៨) លាតសន្ធឹង ៨០០ ម៉ែត្រឆ្លងកាត់គោបុរៈប្រាំលើជ្រលងភ្នំដងរែក។',
        },
        {
          en: 'Koh Ker (UNESCO 2023), Banteay Chhmar, Beng Mealea, and Phnom Chisor showcase imperial reach far beyond Siem Reap.',
          km: 'កោះកេរ (UNESCO ២០២៣) បន្ទាយឆ្មារ បឹងមាលា និងភ្នំជីសូរ បង្ហាញពីវិសាលភាពអាណាចក្រខ្មែរហួសពីតំបន់សៀមរាប។',
        },
      ],
    },
  ],
};
