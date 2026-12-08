import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_POST_ANGKOR_CAMBODIA: DigitalBook = {
  id: 'book-post-angkor-cambodia',
  bookNumber: 'Book V',
  collectionId: 'cambodian-history',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Post-Angkor Cambodia: Longvek, Oudong, Maritime Trade & Cultural Continuity',
    km: 'កម្ពុជាសម័យក្រោយអង្គរ៖ លង្វែក ឧត្តុង្គ ពាណិជ្ជកម្មសមុទ្រ និងនិរន្តរភាពវប្បធម៌',
  },
  subtitle: {
    en: 'Reassessing Cambodia’s 15th to 19th centuries through cosmopolitan river capitals, Theravada renewal at Angkor Wat, and resilient Khmer identity',
    km: 'ការសិក្សាសតវត្សទី ១៥ ដល់ទី ១៩ តាមរយៈរាជធានីពាណិជ្ជកម្មតាមដងទន្លេ ការស្តារពុទ្ធសាសនានៅអង្គរវត្ត និងអត្តសញ្ញាណខ្មែរដ៏រឹងមាំ',
  },
  introduction: {
    en: 'Older colonial histories dismissed the four centuries between the shift from Angkor and the 1863 French Protectorate as Cambodia’s "Dark Ages." Modern historiography—pioneered by Michael Vickery, David Chandler, Mak Phoeun, and Khin Sok—has overturned that stereotype. Far from being a silent void, the Post-Angkor era saw Cambodian monarchs build thriving cosmopolitan river capitals at Chaktomuk, Longvek, and Oudong, engage directly with Chinese, Japanese, Malay, Cham, Portuguese, and Spanish merchants, sustain Angkor Wat as a living Theravada pilgrimage center, and forge the classical literature, law codes, and village monastery traditions that define modern Cambodia.',
    km: 'ឯកសារប្រវត្តិសាស្ត្រសម័យអាណានិគមចាស់ៗធ្លាប់ចាត់ទុករយៈពេលបួនសតវត្សចន្លោះការផ្លាស់ប្តូរពីអង្គរ និងអាណាព្យាបាលបារាំងឆ្នាំ ១៨៦៣ ថាជា «យុគងងឹត»។ ប៉ុន្តែអ្នកប្រវត្តិសាស្ត្រទំនើបដូចជា ម៉ៃឃើល វីកឃើរី ដេវីដ ឆែនឌ្លឺ ម៉ាក់ ភឿន និង ឃិន សុខ បានកែប្រែទស្សនៈនោះ។ ផ្ទុយទៅវិញ សម័យក្រោយអង្គរគឺជាយុគសម័យដែលព្រះមហាក្សត្រខ្មែរកសាងរាជធានីពាណិជ្ជកម្មដ៏រស់រវើកនៅចតុមុខ លង្វែក និងឧត្តុង្គ ប្រាស្រ័យទាក់ទងជាមួយឈ្មួញចិន ជប៉ុន ម៉ាឡេ ព័រទុយហ្គាល់ និងអេស្ប៉ាញ រក្សាអង្គរវត្តជាមជ្ឈមណ្ឌលពុទ្ធសាសនាថេរវាទ និងបង្កើតអក្សរសាស្ត្រ ច្បាប់ និងប្រពៃណីវត្តអារាមខ្មែរទំនើប។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'oudong' },
  coverAccent: '#6b4c35',
  periodIds: ['post-angkor'],
  relatedProvinceIds: ['kandal', 'kampong-chhnang', 'kampong-speu', 'phnom-penh', 'siem-reap'],
  relatedLandmarkIds: ['oudong', 'wat-phnom', 'angkor-wat'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['chandler-vickery-history', 'cik-efeo', 'unesco-tentative-kh', 'efeo-khmer-history'],
  chapters: [
    {
      id: 'chaktomuk-and-longvek',
      number: 1,
      title: {
        en: 'Chaktomuk, Longvek, and Cambodia’s Maritime Renaissance',
        km: 'ចតុមុខ លង្វែក និងការរស់ឡើងវិញនៃពាណិជ្ជកម្មសមុទ្រកម្ពុជា',
      },
      subtitle: {
        en: 'King Ang Chan I, global riverine commerce, and the 16th-century renewal of Angkor Wat',
        km: 'ព្រះបាទអង្គចន្ទទី១ ពាណិជ្ជកម្មតាមដងទន្លេសកល និងការស្តារអង្គរវត្តនាសតវត្សទី ១៦',
      },
      quickOverview: {
        en: 'Establishing capitals at the four-river junction of Chaktomuk and fortified Longvek (1528–1594), Cambodian rulers pivoted to maritime commerce, minted silver coinage, hosted foreign merchant quarters, and sponsored major Theravada restorations at Angkor Wat.',
        km: 'ដោយតាំងរាជធានីនៅចំណុចប្រសព្វទន្លេបួនមុខ (ចតុមុខ) និងក្រុងលង្វែក (១៥២៨–១៥៩៤) ព្រះមហាក្សត្រខ្មែរបានបង្វែរសេដ្ឋកិច្ចទៅរកពាណិជ្ជកម្មសមុទ្រ ទទួលសហគមន៍ពាណិជ្ជករបរទេស និងឧបត្ថម្ភការស្តារប្រាសាទអង្គរវត្ត។',
      },
      mapFocus: {
        label: { en: 'Longvek & Chaktomuk River Corridor', km: 'តំបន់លង្វែក និងទន្លេចតុមុខ' },
        coordinates: [104.76, 11.86],
        zoom: 10,
        provinceId: 'kampong-chhnang',
      },
      sourceIds: ['chandler-vickery-history', 'cik-efeo'],
      relatedFigureIds: ['ponhea-yat', 'ang-chan-i'],
      relatedInscriptionIds: ['ima-38'],
      relatedEventIds: ['evt-1528-longvek', 'evt-1594-fall-of-longvek'],
      sections: [
        {
          id: 'longvek-trade-hub',
          heading: {
            en: 'Longvek: A Cosmopolitan 16th-Century Entrepôt',
            km: 'លង្វែក៖ មជ្ឈមណ្ឌលពាណិជ្ជកម្មអន្តរជាតិនាសតវត្សទី ១៦',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['chandler-vickery-history'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['oudong', 'wat-phnom'],
          relatedProvinceIds: ['kampong-chhnang', 'kandal', 'phnom-penh'],
          paragraphs: [
            {
              en: 'Moving the political center from Angkor to Srei Santhor and the four-river confluence of Chaktomuk (modern Phnom Penh) placed the Cambodian court directly on the navigable Mekong artery connecting the interior forests to the South China Sea. Under King Ang Chan I (r. c. 1516–1566), Cambodia established a fortified capital at Longvek along the Tonle Sap River north of Phnom Penh. Positioned strategically between fertile rice plains and ocean-going junk traffic, Longvek flourished as a vibrant commercial hub exporting cardamom, lacquer, benzoin resin, deer hides, ivory, dried fish, and rice in exchange for Chinese porcelain, Indian cottons, Japanese silver, and firearms.',
              km: 'ការផ្លាស់ប្តូរមជ្ឈមណ្ឌលនយោបាយពីអង្គរទៅស្រីសន្ធរ និងតំបន់ប្រសព្វទន្លេបួនមុខ (ចតុមុខ ឬភ្នំពេញបច្ចុប្បន្ន) បានដាក់រាជវាំងខ្មែរនៅលើផ្លូវទឹកមេគង្គដែលតភ្ជាប់ផ្ទៃប្រទេសទៅសមុទ្រចិនខាងត្បូង។ ក្នុងរជ្ជកាលព្រះបាទអង្គចន្ទទី១ (ប្រហែល ១៥១៦–១៥៦៦) កម្ពុជាបានកសាងរាជធានីលង្វែកនៅតាមដងទន្លេសាបភាគខាងជើងភ្នំពេញ។ លង្វែកបានរីកចម្រើនជាមជ្ឈមណ្ឌលពាណិជ្ជកម្មអន្តរជាតិដ៏សំខាន់ នាំចេញក្រវាញ ជ័រល័ក្ខ ស្បែកសត្វ ភ្លុកដំរី ត្រីងៀត និងអង្ករ ដោះដូរជាមួយកុលាលភាជន៍ចិន ក្រណាត់ឥណ្ឌា និងប្រាក់ជប៉ុន។',
            },
            {
              en: 'European visitors—including Portuguese Dominican missionary Gaspar da Cruz (1556) and Spanish chroniclers—described prosperous markets, distinct quarters of Chinese, Japanese, Malay, Cham, and Portuguese traders, and royal patronage of learning. Simultaneously, King Ang Chan and his successor King Satha I (r. 1576–1594) sponsored major religious works back at Angkor Wat: carving two unfinished panels on the northeast gallery (completed between 1546 and 1564) and restoring the central sanctuary as a premier Theravada Buddhist monastery—documented vividly in the Inscriptions Modernes d’Angkor (IMA).',
              km: 'អ្នកដំណើរអឺរ៉ុប រួមមានបេសកជនព័រទុយហ្គាល់ ហ្គាស្ប៉ា ដា គ្រុស (Gaspar da Cruz ឆ្នាំ ១៥៥៦) បានពិពណ៌នាអំពីទីផ្សារដ៏មមាញឹក សង្កាត់ពាណិជ្ជករចិន ជប៉ុន ម៉ាឡេ ចាម និងព័រទុយហ្គាល់។ ទន្ទឹមនឹងនេះ ព្រះបាទអង្គចន្ទ និងព្រះបាទសត្ថាទី១ (១៥៧៦–១៥៩៤) បានឧបត្ថម្ភការស្តារប្រាសាទអង្គរវត្តឡើងវិញ ដោយឆ្លាក់បង្ហើយផ្ទាំងចម្លាក់ថែវភាគឦសាន (១៥៤៦–១៥៦៤) និងរៀបចំប្រាសាទកណ្តាលជាមជ្ឈមណ្ឌលព្រះពុទ្ធសាសនាថេរវាទ ដែលកត់ត្រាក្នុងសិលាចារឹកសម័យកណ្តាលអង្គរ (IMA)។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Longvek (16th century) integrated Cambodia into early modern Asian and European maritime trade networks.',
          km: 'ក្រុងលង្វែកនាសតវត្សទី ១៦ បានតភ្ជាប់កម្ពុជាទៅនឹងបណ្តាញពាណិជ្ជកម្មសមុទ្រអាស៊ី និងអឺរ៉ុប។',
        },
        {
          en: 'King Ang Chan I sponsored the completion of Angkor Wat’s northeast bas-relief panels in 1546–1564.',
          km: 'ព្រះបាទអង្គចន្ទទី១ បានឧបត្ថម្ភការឆ្លាក់បង្ហើយផ្ទាំងចម្លាក់ថែវភាគឦសាននៃអង្គរវត្តនៅឆ្នាំ ១៥៤៦–១៥៦៤។',
        },
      ],
    },
    {
      id: 'oudong-and-theravada-resilience',
      number: 2,
      title: {
        en: 'Oudong, Regional Geopolitics, and Theravada Cultural Resilience',
        km: 'ឧត្តុង្គ ភូមិសាស្ត្រនយោបាយតំបន់ និងភាពរឹងមាំនៃវប្បធម៌ថេរវាទ',
      },
      subtitle: {
        en: 'From the 1594 fall of Longvek through the royal capital of Oudong (1618–1866) and King Ang Duong’s reforms',
        km: 'ពីការបែកបន្ទាយលង្វែកឆ្នាំ ១៥៩៤ ដល់រាជធានីឧត្តុង្គ (១៦១៨–១៨៦៦) និងកំណែទម្រង់ព្រះបាទអង្គឌួង',
      },
      quickOverview: {
        en: 'After Ayutthaya captured Longvek in 1594, King Chey Chettha II established Oudong (1618), which served as Cambodia’s royal capital for nearly 250 years. Despite intense 18th–19th century geopolitical pressure from Siam and Vietnam, Theravada wats, Khmer literature, and King Ang Duong’s reforms sustained national continuity.',
        km: 'ក្រោយបន្ទាយលង្វែកបែកនៅឆ្នាំ ១៥៩៤ ព្រះបាទជ័យជេដ្ឋាទី២ បានតាំងរាជធានីឧត្តុង្គ (១៦១៨) ដែលជារាជធានីជិត ២៥០ ឆ្នាំ។ ទោះមានសម្ពាធពីប្រទេសជិតខាងក៏ដោយ វត្តអារាមថេរវាទ អក្សរសាស្ត្រខ្មែរ និងកំណែទម្រង់ព្រះបាទអង្គឌួង បានរក្សានិរន្តរភាពជាតិ។',
      },
      mapFocus: {
        label: { en: 'Oudong Royal Mountain & Stupas', km: 'ភ្នំព្រះរាជទ្រព្យ (ឧត្តុង្គ)' },
        coordinates: [104.75, 11.825],
        zoom: 12,
        provinceId: 'kandal',
        landmarkId: 'oudong',
      },
      sourceIds: ['chandler-vickery-history', 'unesco-tentative-kh', 'cik-efeo'],
      relatedFigureIds: ['ang-duong'],
      relatedInscriptionIds: ['ima-38'],
      relatedEventIds: ['evt-1618-oudong-capital', 'evt-1701-ima38', 'evt-1848-ang-duong'],
      sections: [
        {
          id: 'oudong-era',
          heading: {
            en: 'Oudong: Royal Stupas, Village Monasteries, and Literary Flourishing',
            km: 'ឧត្តុង្គ៖ ចេតិយរាជ្យ វត្តអារាមជនបទ និងភាពរុងរឿងនៃអក្សរសាស្ត្រ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['chandler-vickery-history', 'unesco-tentative-kh'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['oudong'],
          relatedProvinceIds: ['kandal', 'kampong-speu'],
          paragraphs: [
            {
              en: 'Following the capture of Longvek by King Naresuan of Ayutthaya in 1594—an event deeply etched in Cambodian historical memory through legends of lost royal archives and sacred statues—King Chey Chettha II inaugurated the new royal capital of Oudong (Oudong Meanchey) in 1618 beside the twin-ridged hill of Phnom Preah Reach Troap. For nearly two and a half centuries (1618–1866), Oudong served as Cambodia’s ceremonial and political seat, crowned by brick and stucco royal stupas enshrining the remains of Cambodian monarchs.',
              km: 'បន្ទាប់ពីការបែកបន្ទាយលង្វែកនៅឆ្នាំ ១៥៩៤ ព្រះបាទជ័យជេដ្ឋាទី២ បានស្ថាបនារាជធានីថ្មីនៅឧត្តុង្គមានជ័យនៅឆ្នាំ ១៦១៨ ក្បែរភ្នំព្រះរាជទ្រព្យ។ អស់រយៈពេលជិត ២៥០ ឆ្នាំ (១៦១៨–១៨៦៦) ឧត្តុង្គគឺជាមជ្ឈមណ្ឌលនយោបាយ និងពិធីការរបស់កម្ពុជា ដែលលើកំពូលភ្នំមានចេតិយតម្កល់ព្រះបរមអដ្ឋិធាតុព្រះមហាក្សត្រខ្មែរជាច្រើនអង្គ។',
            },
            {
              en: 'Throughout the 18th and early 19th centuries, Cambodia faced severe territorial competition between two expanding neighbors—Siam (Thailand) to the west and the Nguyen dynasty of Vietnam to the east—culminating in devastating regional wars during the 1830s and 1840s. Yet at the grassroots level, Khmer society displayed remarkable cultural resilience. Every rural village centered on a Theravada Buddhist monastery (wat) that functioned simultaneously as school, library of palm-leaf manuscripts (sastra sleuk rith), legal mediator, and repository of classical poetry—producing enduring works such as the Middle Khmer Reamker, didactic verse codes (Chbab), and poetic romances like Tum Teav. Under King Ang Duong (r. 1848–1860), Cambodia experienced a notable cultural and administrative revival: codifying laws, minting national currency, building roads linking Oudong to the port of Kampot, and composing classic literary works before his son King Norodom sought French diplomatic protection in 1863.',
              km: 'ក្នុងសតវត្សទី ១៨ និងដើមសតវត្សទី ១៩ កម្ពុជាបានប្រឈមនឹងសម្ពាធភូមិសាស្ត្រនយោបាយយ៉ាងខ្លាំងពីប្រទេសជិតខាងទាំងពីរគឺសៀម និងវៀតណាម។ យ៉ាងណាក៏ដោយ នៅកម្រិតមូលដ្ឋាន សង្គមខ្មែរមានភាពរឹងមាំផ្នែកវប្បធម៌ដ៏គួរឱ្យកោតសរសើរ។ ភូមិនីមួយៗមានវត្តអារាមថេរវាទដែលដើរតួជាសាលារៀន បណ្ណាល័យសាស្ត្រាស្លឹករឹត និងមជ្ឈមណ្ឌលរក្សាអក្សរសាស្ត្រ ដូចជា រឿងរាមកេរ្តិ៍ ច្បាប់អប់រំផ្សេងៗ និងរឿងទុំទាវ។ ក្នុងរជ្ជកាលព្រះបាទអង្គឌួង (១៨៤៨–១៨៦០) កម្ពុជាទទួលបានការស្តារវប្បធម៌ និងរដ្ឋបាលឡើងវិញ ដោយកែទម្រង់ច្បាប់ ផលិតប្រាក់ជាតិ កសាងផ្លូវពីឧត្តុង្គទៅកំពង់ផែកំពត និងនិពន្ធស្នាដៃអក្សរសាស្ត្រដ៏មានតម្លៃ។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Oudong served as Cambodia’s royal capital from 1618 to 1866 and is on Cambodia’s UNESCO World Heritage Tentative List.',
          km: 'ឧត្តុង្គជារាជធានីកម្ពុជាពីឆ្នាំ ១៦១៨ ដល់ ១៨៦៦ និងស្ថិតក្នុងបញ្ជីត្រៀមបេតិកភណ្ឌពិភពលោក UNESCO។',
        },
        {
          en: 'Village Theravada monasteries preserved Khmer literacy, palm-leaf manuscripts, and national identity through centuries of geopolitical pressure.',
          km: 'វត្តអារាមថេរវាទតាមភូមិបានរក្សាអក្សរសាស្ត្រ សាស្ត្រាស្លឹករឹត និងអត្តសញ្ញាណជាតិខ្មែរឆ្លងកាត់សម្ពាធតំបន់ជាច្រើនសតវត្ស។',
        },
      ],
    },
  ],
};
