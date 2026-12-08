import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_FUNAN_EARLY_KINGDOMS: DigitalBook = {
  id: 'book-funan-early-kingdoms',
  bookNumber: 'Book II',
  collectionId: 'cambodian-history',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Funan and Early Kingdoms of the Mekong Delta',
    km: 'អាណាចក្រហ្វូណន និងនគរដំបូងនៃដីសណ្តទន្លេមេគង្គ',
  },
  subtitle: {
    en: 'Angkor Borei, Phnom Da, maritime trade crossroads, Chinese chronicles, and the earliest Khmer sanctuaries (c. 1st – 6th century CE)',
    km: 'អង្គរបុរី ភ្នំដា ផ្លូវបំបែកពាណិជ្ជកម្មសមុទ្រ កំណត់ត្រាចិន និងប្រាសាទខ្មែរដំបូងៗ (ប្រហែល សតវត្សទី ១ – ៦)',
  },
  introduction: {
    en: 'During the first six centuries of the Common Era, the Mekong Delta and southern Cambodia emerged as Southeast Asia’s earliest documented center of urban life, international maritime commerce, and monumental religious art. Known in Chinese dynastic annals as "Funan"—a transcription thought by many scholars to reflect the Old Khmer title kurung bnam ("king of the mountain")—this network of riverine cities linked ports like Oc Eo with inland centers such as Angkor Borei and the sacred hill of Phnom Da in Takeo Province. Modern archaeology by the Lower Mekong Archaeological Project (LOMAP) has transformed Funan from a shadowy legend into a vividly documented early civilization.',
    km: 'ក្នុងអំឡុងប្រាំមួយសតវត្សដំបូងនៃគ្រិស្តសករាជ តំបន់ដីសណ្តទន្លេមេគង្គ និងភាគខាងត្បូងកម្ពុជាបានលេចឡើងជាមជ្ឈមណ្ឌលដំបូងបំផុតនៅអាស៊ីអាគ្នេយ៍នៃជីវភាពទីក្រុង ពាណិជ្ជកម្មសមុទ្រអន្តរជាតិ និងសិល្បៈសាសនាបុរាណ។ ត្រូវបានស្គាល់ក្នុងកំណត់ត្រារាជវង្សចិនថា «ហ្វូណន» (Funan) ដែលអ្នកប្រាជ្ញជាច្រើនជឿថាប្រែសំឡេងមកពីពាក្យខ្មែរបុរាណ «គុរុងវ្នំ» (ស្តេចភ្នំ) បណ្តាញទីក្រុងតាមដងទន្លេនេះបានតភ្ជាប់កំពង់ផែអូរកែវទៅនឹងមជ្ឈមណ្ឌលខាងក្នុងដូចជាអង្គរបុរី និងភ្នំដាក្នុងខេត្តតាកែវ។ បុរាណវិទ្យាទំនើបតាមរយៈគម្រោងបុរាណវិទ្យាមេគង្គក្រោម (LOMAP) បានផ្លាស់ប្តូរការយល់ដឹងអំពីហ្វូណនពីរឿងព្រេងឱ្យទៅជាអរិយធម៌ដំបូងដែលមានភស្តុតាងច្បាស់លាស់។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'phnom-da' },
  coverAccent: '#7c5132',
  periodIds: ['prehistoric-funan'],
  relatedProvinceIds: ['takeo', 'prey-veng', 'kampot', 'kandal'],
  relatedLandmarkIds: ['phnom-da', 'angkor-borei'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['lomap-angkor-borei', 'unesco-tentative-kh', 'efeo-khmer-history', 'national-museum-kh', 'chandler-vickery-history'],
  chapters: [
    {
      id: 'angkor-borei-urban-genesis',
      number: 1,
      title: {
        en: 'Angkor Borei and Early Urbanization in the Lower Mekong',
        km: 'អង្គរបុរី និងការកកើតទីក្រុងដំបូងនៅមេគង្គក្រោម',
      },
      subtitle: {
        en: 'Brick walls, ancient canals, and LOMAP excavations in Takeo Province',
        km: 'កំពែងឥដ្ឋ ព្រែកជីកបុរាណ និងកំណាយរបស់គម្រោង LOMAP ក្នុងខេត្តតាកែវ',
      },
      quickOverview: {
        en: 'Occupied continuously from roughly 500 BCE onward, Angkor Borei grew into a 300-hectare brick-walled city connected by engineered canals to the sacred hill of Phnom Da and coastal Mekong Delta ports.',
        km: 'មានមនុស្សរស់នៅជាបន្តបន្ទាប់តាំងពីប្រហែល ៥០០ ឆ្នាំមុនគ.ស. អង្គរបុរីបានរីកធំជាទីក្រុងមានកំពែងឥដ្ឋទំហំប្រមាណ ៣០០ ហិកតា តភ្ជាប់ដោយព្រែកជីកបុរាណទៅភ្នំដា និងកំពង់ផែដីសណ្តមេគង្គ។',
      },
      mapFocus: {
        label: { en: 'Angkor Borei & Phnom Da, Takeo', km: 'អង្គរបុរី និងភ្នំដា ខេត្តតាកែវ' },
        coordinates: [104.978, 10.992],
        zoom: 11.5,
        provinceId: 'takeo',
        landmarkId: 'phnom-da',
      },
      sourceIds: ['lomap-angkor-borei', 'unesco-tentative-kh'],
      relatedFigureIds: ['kaundinya-soma'],
      relatedInscriptionIds: ['k-600'],
      relatedEventIds: ['evt-funan-emergence', 'evt-kang-tai-embassy'],
      sections: [
        {
          id: 'lomap-findings',
          heading: {
            en: 'What Archaeology Reveals at Angkor Borei',
            km: 'អ្វីដែលបុរាណវិទ្យារកឃើញនៅអង្គរបុរី',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['lomap-angkor-borei', 'unesco-tentative-kh'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['phnom-da'],
          relatedProvinceIds: ['takeo'],
          paragraphs: [
            {
              en: 'For generations, historians knew Funan almost entirely through third- to sixth-century Chinese diplomatic summaries. Beginning in 1996, the Lower Mekong Archaeological Project (LOMAP)—co-founded by anthropologist Miriam Stark (University of Hawaiʻi at Mānoa) and Cambodian archaeologist Chuch Phoeurn—transformed our empirical picture through deep excavations at Angkor Borei in Takeo Province. Radiocarbon dates from the Wat Komnou cemetery and urban trenches prove that settlement at Angkor Borei began around 500–400 BCE, centuries before Indian religious iconography appeared.',
              km: 'អស់ជាច្រើនជំនាន់ អ្នកប្រវត្តិសាស្ត្រស្គាល់ហ្វូណនស្ទើរតែទាំងស្រុងតាមរយៈកំណត់ត្រាការទូតចិននាសតវត្សទី ៣ ដល់ទី ៦។ ចាប់ពីឆ្នាំ ១៩៩៦ គម្រោងបុរាណវិទ្យាមេគង្គក្រោម (LOMAP) ដែលសហស្ថាបនិកដោយបណ្ឌិត មីរៀម ស្តាក (Miriam Stark) និងសាស្ត្រាចារ្យ ឈុច ភឿន បានផ្លាស់ប្តូរការយល់ដឹងតាមរយៈកំណាយជ្រៅនៅអង្គរបុរី ខេត្តតាកែវ។ កាលបរិច្ឆេទកាបូនវិទ្យុសកម្មពីទីបញ្ចុះសពវត្តគំនូរ និងរណ្តៅកំណាយក្នុងទីក្រុង បញ្ជាក់ថាការតាំងទីលំនៅនៅអង្គរបុរីបានចាប់ផ្តើមប្រហែល ៥០០–៤០០ ឆ្នាំមុនគ.ស. ជាច្រើនសតវត្សមុនពេលមានឥទ្ធិពលសាសនាឥណ្ឌា។',
            },
            {
              en: 'By the early centuries CE, residents had enclosed approximately 300 hectares within a massive perimeter brick wall roughly 6 kilometers in length and up to 4.5 meters high, encircled by a moat. Over 150 ancient water reservoirs and brick architectural mounds have been recorded inside the walls. Radiating outward from Angkor Borei, a remarkable network of hand-dug canals stretched tens of kilometers southward across the seasonally flooded delta toward Oc Eo (in modern An Giang Province, Vietnam), facilitating both flood-recession agriculture and rapid boat transport to the Gulf of Thailand.',
              km: 'នៅដើមគ្រិស្តសករាជ អ្នកស្រុកបានសាងសង់កំពែងឥដ្ឋព័ទ្ធជុំវិញផ្ទៃដីប្រមាណ ៣០០ ហិកតា ដែលមានប្រវែងប្រហែល ៦ គីឡូម៉ែត្រ និងកម្ពស់រហូតដល់ ៤,៥ ម៉ែត្រ អមដោយគូទឹកព័ទ្ធជុំវិញ។ ត្រពាំងបុរាណ និងទួលប្រាសាទឥដ្ឋជាង ១៥០ កន្លែងត្រូវបានកត់ត្រានៅខាងក្នុងកំពែង។ ចេញពីអង្គរបុរី បណ្តាញព្រែកជីកបុរាណលាតសន្ធឹងរាប់សិបគីឡូម៉ែត្រឆ្ពោះទៅភាគខាងត្បូងកាត់ដីសណ្តទៅដល់កំពង់ផែអូរកែវ ជួយសម្រួលទាំងការដាំស្រូវប្រាំង និងការដឹកជញ្ជូនតាមទូកឆ្ពោះទៅឈូងសមុទ្រថៃ។',
            },
          ],
        },
        {
          id: 'phnom-da-art',
          heading: {
            en: 'Phnom Da and the Dawn of Classical Khmer Sculpture',
            km: 'ភ្នំដា និងការចាប់ផ្តើមនៃចម្លាក់ខ្មែរបុរាណ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['lomap-angkor-borei', 'national-museum-kh', 'unesco-tentative-kh'],
          glossaryTermIds: ['prasat', 'laterite', 'sandstone'],
          relatedLandmarkIds: ['phnom-da'],
          relatedProvinceIds: ['takeo'],
          paragraphs: [
            {
              en: 'Rising abruptly from the seasonal floodwaters about 3 kilometers south of Angkor Borei, the granite hill of Phnom Da served as a premier sacred sanctuary. Along its lower slopes, early artisans excavated artificial cave shrines (Asram Maha Rosei sits nearby on adjacent Phnom Borei), while its summit preserves a laterite and brick tower whose surviving structure reflects later restoration atop a sixth-century foundation. Recognizing this extraordinary heritage, Cambodia inscribed "The Site of Angkor Borei and Phnom Da" on its UNESCO World Heritage Tentative List in March 2020.',
              km: 'ងើបឡើងយ៉ាងច្បាស់ពីវាលទំនាបលិចទឹកចម្ងាយប្រមាណ ៣ គីឡូម៉ែត្រខាងត្បូងអង្គរបុរី ភ្នំដាបានបម្រើជាទីសក្ការបូជាដ៏សំខាន់បំផុត។ នៅតាមជើងភ្នំ សិប្បករបុរាណបានដាប់ល្អាងសក្ការៈសិប្បនិម្មិត ហើយនៅលើកំពូលភ្នំមានប្រាង្គថ្មបាយក្រៀម និងឥដ្ឋដែលឈរលើគ្រឹះសតវត្សទី ៦។ ដោយទទួលស្គាល់តម្លៃបេតិកភណ្ឌដ៏ពិសេសនេះ កម្ពុជាបានដាក់បញ្ចូល «ស្ថានីយអង្គរបុរី និងភ្នំដា» ក្នុងបញ្ជីត្រៀមបេតិកភណ្ឌពិភពលោក UNESCO នៅខែមីនា ឆ្នាំ ២០២០។',
            },
            {
              en: 'From Phnom Da came some of the finest surviving sculptures of early Southeast Asia—now masterpieces of the National Museum of Cambodia in Phnom Penh—including monumental sandstone statues of eight-armed Vishnu, Krishna Govardhana lifting Mount Govardhana, Balarama, and Harihara (the combined manifestation of Shiva and Vishnu). Sculpted in the round yet anchored by subtle horseshoe-shaped stone arches for structural support, the "Phnom Da style" demonstrates that Khmer sculptors did not passively imitate Indian models; they rapidly forged an original aesthetic of serene facial naturalism and balanced anatomical grace.',
              km: 'ពីភ្នំដា គេបានរកឃើញបដិមាថ្មភក់ដ៏វិចិត្របំផុតមួយចំនួននៃអាស៊ីអាគ្នេយ៍ដំបូង ដែលបច្ចុប្បន្នជាស្នាដៃឯកនៅសារមន្ទីរជាតិកម្ពុជា រួមមានបដិមាព្រះវិស្ណុដៃប្រាំបី ព្រះគ្រឹស្ណៈលើកភ្នំគោវធ៌ន ពលរាម និងព្រះហរិហរៈ (ការរួមបញ្ចូលគ្នារវាងព្រះសិវៈ និងព្រះវិស្ណុ)។ រចនាបថភ្នំដាបង្ហាញថា សិល្បករខ្មែរមិនមែនគ្រាន់តែចម្លងតាមគំរូឥណ្ឌាទាំងស្រុងនោះទេ ប៉ុន្តែបានច្នៃប្រឌិតសោភ័ណភាពផ្ទាល់ខ្លួនដ៏ទន់ភ្លន់ ធម្មជាតិ និងមានតុល្យភាពសមាមាត្រយ៉ាងល្អឥតខ្ចោះ។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Angkor Borei was settled by ~500 BCE and enclosed within a 6 km brick wall covering ~300 hectares.',
          km: 'អង្គរបុរីមានមនុស្សរស់នៅតាំងពីប្រហែល ៥០០ មុនគ.ស. និងមានកំពែងឥដ្ឋប្រវែង ៦ គីឡូម៉ែត្រព័ទ្ធផ្ទៃដីប្រមាណ ៣០០ ហិកតា។',
        },
        {
          en: 'Phnom Da yielded Cambodia’s earliest monumental sandstone sculptures, including eight-armed Vishnu and Krishna Govardhana.',
          km: 'ភ្នំដាជាប្រភពនៃបដិមាថ្មភក់ដ៏ចំណាស់បំផុតរបស់កម្ពុជា រួមមានព្រះវិស្ណុដៃប្រាំបី និងព្រះគ្រឹស្ណៈលើកភ្នំគោវធ៌ន។',
        },
      ],
    },
    {
      id: 'maritime-trade-chinese-accounts',
      number: 2,
      title: {
        en: 'Maritime Crossroads, Chinese Chronicles, and Historical Debate',
        km: 'ផ្លូវបំបែកពាណិជ្ជកម្មសមុទ្រ កំណត់ត្រាចិន និងការពិភាក្សាប្រវត្តិសាស្ត្រ',
      },
      subtitle: {
        en: 'Kang Tai’s 3rd-century embassy, Roman medallions, Kaundinya–Soma traditions, and the debate over Funan’s political structure',
        km: 'បេសកទូតចិន កាំង ថៃ នាសតវត្សទី ៣ រឿងព្រេងកៅណ្ឌិន្យ-សោមា និងការពិភាក្សាអំពីរចនាសម្ព័ន្ធនយោបាយហ្វូណន',
      },
      quickOverview: {
        en: 'Funan sat at the pivot of maritime trade between India, Persia, Rome, and China. While Chinese envoys described walled cities, libraries, and taxation in gold and pearls, modern historians debate whether Funan was a unified empire or a flexible federation of allied port-polities.',
        km: 'ហ្វូណនស្ថិតនៅចំណុចប្រសព្វនៃពាណិជ្ជកម្មសមុទ្ររវាងឥណ្ឌា ពែរ្ស រ៉ូម និងចិន។ ខណៈបេសកទូតចិនរៀបរាប់ពីទីក្រុងមានកំពែង និងបណ្ណាល័យ អ្នកប្រវត្តិសាស្ត្រទំនើបពិភាក្សាថា ហ្វូណនអាចជាបណ្តាញសម្ព័ន្ធភាពនៃបុរីកំពង់ផែជាជាងចក្រភពកណ្តាលតែមួយ។',
      },
      sourceIds: ['chandler-vickery-history', 'efeo-khmer-history', 'lomap-angkor-borei'],
      relatedFigureIds: ['kaundinya-soma'],
      relatedInscriptionIds: ['k-5'],
      relatedEventIds: ['evt-kang-tai-embassy'],
      sections: [
        {
          id: 'chinese-envoys-trade',
          heading: {
            en: 'Chinese Diplomatic Reports and Global Trade Goods',
            km: 'របាយការណ៍ការទូតចិន និងទំនិញពាណិជ្ជកម្មសកល',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['efeo-khmer-history', 'chandler-vickery-history'],
          glossaryTermIds: [],
          relatedLandmarkIds: [],
          relatedProvinceIds: ['takeo'],
          paragraphs: [
            {
              en: 'In the mid-third century CE (c. 245–250 CE), the Eastern Wu state of China dispatched two envoys, Kang Tai and Zhu Ying, to the Mekong Delta. Preserved in later Chinese encyclopedias and dynastic histories (including the Book of Liang), their reports describe walled settlements with wooden stilt houses, royal palaces, archives written in an Indic script, and active diplomatic missions sent to both China and northern India. Ships sailing between the Indian Ocean and southern China stopped in Funan’s harbors to await monsoon wind reversals, trading spices, aromatic woods, tin, ivory, textiles, and glassware.',
              km: 'នៅពាក់កណ្តាលសតវត្សទី ៣ (ប្រហែល គ.ស. ២៤៥–២៥០) រដ្ឋអ៊ូខាងកើតនៃប្រទេសចិនបានបញ្ជូនបេសកទូតពីរនាក់គឺ កាំង ថៃ (Kang Tai) និង ជូ អ៊ីង (Zhu Ying) មកដីសណ្តទន្លេមេគង្គ។ កំណត់ត្រារបស់ពួកគេបានពិពណ៌នាអំពីទីក្រុងមានកំពែង ផ្ទះឈើខ្ពស់ផុតពីដី ព្រះបរមរាជវាំង បណ្ណសារសរសេរជាអក្សរមានប្រភពពីឥណ្ឌា និងបេសកកម្មការទូតទៅប្រទេសចិន និងឥណ្ឌា។ សំពៅពាណិជ្ជកម្មដែលធ្វើដំណើររវាងមហាសមុទ្រឥណ្ឌា និងចិនខាងត្បូង បានចូលចតនៅកំពង់ផែហ្វូណនដើម្បីរង់ចាំរដូវខ្យល់មូសុងផ្លាស់ប្តូរ ដោយដោះដូរគ្រឿងទេស ឈើក្រអូប សំណប៉ាហាំង ភ្លុកដំរី ក្រណាត់ និងគ្រឿងកញ្ចក់។',
            },
            {
              en: 'Archaeological finds across the Oc Eo–Angkor Borei cultural zone corroborate this remarkable reach: excavations have yielded Roman gold medallions imitating emperors Antoninus Pius and Marcus Aurelius, Sasanian Persian seals, Han and Jin Chinese bronze mirrors, Indian intaglio gemstones, and locally cast tin amulets bearing Hindu and Buddhist symbols. Crucially, the adoption of Sanskrit writing, Vaishnavism, Shaivism, and Buddhism occurred through peaceful commercial and intellectual exchange—not military conquest from India—as local Khmer rulers selectively adapted prestigious ideas to bolster their own authority.',
              km: 'វត្ថុបុរាណដែលរកឃើញនៅតំបន់វប្បធម៌អូរកែវ-អង្គរបុរី បានបញ្ជាក់យ៉ាងច្បាស់ពីទំនាក់ទំនងអន្តរជាតិនេះ រួមមានមេដាយមាសរ៉ូម៉ាំងសម័យអធិរាជ អង់តូនីនុស ភីអ៊ុស និង ម៉ាកុស អូរេលីអ៊ុស ត្រាពែរ្សសាសានីដ កញ្ចក់សំរឹទ្ធិចិនសម័យហាន ត្បូងឆ្លាក់ឥណ្ឌា និងគ្រឿងសក្ការៈសំណប៉ាហាំងមាននិមិត្តសញ្ញាព្រហ្មញ្ញសាសនា និងពុទ្ធសាសនា។ ការទទួលយកអក្សរសំស្ក្រឹត និងសាសនាឥណ្ឌាបានកើតឡើងតាមរយៈពាណិជ្ជកម្ម និងការផ្លាស់ប្តូរវប្បធម៌ដោយសន្តិវិធី មិនមែនតាមរយៈការឈ្លានពានយោធាឡើយ។',
            },
          ],
        },
        {
          id: 'kaundinya-soma-and-debate',
          heading: {
            en: 'Foundation Legends vs. Scholarly Debate on Political Boundaries',
            km: 'រឿងព្រេងកកើតរដ្ឋ និងការពិភាក្សាសិក្សាអំពីព្រំដែននយោបាយ',
          },
          evidenceLevel: 'scholarly-debate',
          uncertaintyNote: {
            en: 'No contemporary inscription uses the name "Funan", and no precise political borders can be drawn on a map. Historians distinguish between the legendary marriage of Kaundinya and Soma and the archaeological reality of multi-centered riverine chiefdoms.',
            km: 'គ្មានសិលាចារឹកសម័យនោះណាមួយប្រើឈ្មោះ «ហ្វូណន» ទេ ហើយក៏មិនអាចគូសព្រំដែននយោបាយច្បាស់លាស់លើផែនទីបានដែរ។ អ្នកប្រវត្តិសាស្ត្របែងចែកយ៉ាងច្បាស់រវាងរឿងព្រេងកៅណ្ឌិន្យ-សោមា និងភស្តុតាងបុរាណវិទ្យា។',
          },
          sourceIds: ['chandler-vickery-history', 'lomap-angkor-borei'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['phnom-da'],
          relatedProvinceIds: ['takeo'],
          paragraphs: [
            {
              en: 'Both Chinese chronicles (recording Huntian and Liu-ye) and later Khmer inscriptions (recording the Brahmin Kaundinya and the Naga princess Soma, remembered in Khmer folklore as Preah Thong and Neang Neak) preserve a foundational charter myth: an overseas newcomer marries an indigenous sovereign woman whose lineage owns the land and waters. Scholars interpret this enduring narrative as a cultural metaphor for how local coastal societies integrated foreign ritual knowledge while keeping indigenous matrilineal prestige and territorial legitimacy at the heart of kingship.',
              km: 'ទាំងកំណត់ត្រាចិន (ហ៊ុនទៀន និងលីវយី) និងសិលាចារឹកខ្មែរក្រោយមកទៀត (ព្រាហ្មណ៍កៅណ្ឌិន្យ និងព្រះនាងសោមា ដែលត្រូវបានចងចាំក្នុងរឿងព្រេងខ្មែរថា ព្រះថោង និងនាងនាគ) បានរក្សាទុកនិទានកកើតរដ្ឋដ៏ល្បីល្បាញមួយ៖ បុរសអ្នកដំណើរតាមសមុទ្ររៀបអភិសេកជាមួយម្ចាស់ក្សត្រីម្ចាស់ទឹកដី។ អ្នកប្រាជ្ញបកស្រាយថា រឿងនេះគឺជានិមិត្តរូបវប្បធម៌នៃការបញ្ចូលគ្នារវាងចំណេះដឹងពិធីសាសនាពីខាងក្រៅ និងអំណាចម្ចាស់ទឹកដីដើមដែលផ្តល់តម្លៃដល់ខ្សែមាតាធិបតេយ្យ។',
            },
            {
              en: 'Modern historians such as Michael Vickery and Miriam Stark caution against depicting Funan as a monolithic territorial empire with fixed borders. Instead, archaeological survey across southern Cambodia and the Mekong Delta suggests a dynamic "mandala" network of competing and cooperating riverine polities—shifting in primacy as trade routes moved southward toward the Strait of Malacca in the 5th and 6th centuries, setting the stage for inland agricultural centers like Chenla to rise.',
              km: 'អ្នកប្រវត្តិសាស្ត្រទំនើបដូចជា ម៉ៃឃើល វីកឃើរី (Michael Vickery) និង មីរៀម ស្តាក ក្រើនរំលឹកកុំឱ្យយល់ថាហ្វូណនជាចក្រភពតែមួយដែលមានព្រំដែនរឹងមាំ។ ផ្ទុយទៅវិញ ភស្តុតាងបុរាណវិទ្យាបង្ហាញថា ហ្វូណនទំនងជាបណ្តាញ «មណ្ឌល» (mandala) នៃបុរីតាមដងទន្លេដែលទាំងសហការ និងប្រកួតប្រជែងគ្នា ហើយបានផ្លាស់ប្តូរអំណាចនៅសតវត្សទី ៥ និងទី ៦ នៅពេលផ្លូវពាណិជ្ជកម្មសមុទ្របែរទៅច្រកសមុទ្រម៉ាឡាកា ដែលបើកផ្លូវឱ្យមជ្ឈមណ្ឌលកសិកម្មខាងក្នុងដូចជាចេនឡាឡើងកាន់អំណាច។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Chinese envoys Kang Tai and Zhu Ying (c. 245–250 CE) left the earliest written accounts of Funan’s cities and maritime trade.',
          km: 'បេសកទូតចិន កាំង ថៃ និង ជូ អ៊ីង (ប្រហែល គ.ស. ២៤៥–២៥០) បានបន្សល់កំណត់ត្រាសរសេរដំបូងបំផុតអំពីទីក្រុង និងពាណិជ្ជកម្មហ្វូណន។',
        },
        {
          en: 'Modern scholarship views Funan as a multi-centered riverine mandala rather than a single rigidly bounded empire.',
          km: 'ការសិក្សាទំនើបមើលឃើញហ្វូណនជាបណ្តាញបុរីតាមដងទន្លេច្រើនមជ្ឈមណ្ឌល ជាជាងចក្រភពមានព្រំដែនរឹងមាំតែមួយ។',
        },
      ],
    },
  ],
};
