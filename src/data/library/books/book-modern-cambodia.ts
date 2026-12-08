import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_MODERN_CAMBODIA: DigitalBook = {
  id: 'book-modern-cambodia',
  bookNumber: 'Book VII',
  collectionId: 'cambodian-history',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Independence and Modern Cambodia (1953–Present)',
    km: 'ឯករាជ្យជាតិ និងកម្ពុជាសម័យទំនើប (១៩៥៣–បច្ចុប្បន្ន)',
  },
  subtitle: {
    en: 'The Sangkum era, New Khmer Architecture, civil conflict and the Khmer Rouge tragedy, the 1991 Paris Peace Agreements, and contemporary heritage revival',
    km: 'សម័យសង្គមរាស្ត្រនិយម ស្ថាបត្យកម្មខ្មែរទំនើប វិបត្តិសង្គ្រាមនិងរបបខ្មែរក្រហម កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស ១៩៩១ និងការអភិវឌ្ឍបច្ចុប្បន្ន',
  },
  introduction: {
    en: 'Modern Cambodian history since independence on November 9, 1953 encompasses extraordinary creative achievement, devastating tragedy, and remarkable national resilience. From the educational expansion and architectural modernism of the Sangkum Reastr Niyum era (1955–1970), Cambodia was drawn into regional Cold War conflict, civil war, and the catastrophic rule of Democratic Kampuchea (1975–1979). Following decades of recovery, the 1991 Paris Peace Agreements, the 1993 Constitution, transitional justice at the ECCC, and international heritage stewardship, Cambodia has rebuilt its institutions, living arts, and cultural landscapes for new generations.',
    km: 'ប្រវត្តិសាស្ត្រកម្ពុជាសម័យទំនើបចាប់តាំងពីទទួលឯករាជ្យនៅថ្ងៃទី ៩ ខែវិច្ឆិកា ឆ្នាំ ១៩៥៣ ឆ្លងកាត់ទាំងសមិទ្ធផលច្នៃប្រឌិតដ៏អស្ចារ្យ សោកនាដកម្មដ៏ធ្ងន់ធ្ងរ និងភាពធន់ដ៏គួរឱ្យស្ញប់ស្ញែងរបស់ប្រជាជាតិ។ ចាប់ពីការរីកចម្រើនផ្នែកអប់រំ និងស្ថាបត្យកម្មទំនើបនាសម័យសង្គមរាស្ត្រនិយម (១៩៥៥–១៩៧០) កម្ពុជាត្រូវបានអូសទាញចូលក្នុងជម្លោះសង្គ្រាមត្រជាក់ សង្គ្រាមស៊ីវិល និងរបបកម្ពុជាប្រជាធិបតេយ្យ (១៩៧៥–១៩៧៩)។ បន្ទាប់ពីការស្តារប្រទេស កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីសឆ្នាំ ១៩៩១ រដ្ឋធម្មនុញ្ញឆ្នាំ ១៩៩៣ តុលាការកាត់ទោសខ្មែរក្រហម (ECCC) និងការអភិរក្សបេតិកភណ្ឌអន្តរជាតិ កម្ពុជាបានកសាងស្ថាប័ន សិល្បៈ និងសង្គមឡើងវិញសម្រាប់ជំនាន់ក្រោយ។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'independence-monument' },
  coverAccent: '#1f4e45',
  periodIds: ['modern-cambodia'],
  relatedProvinceIds: ['phnom-penh', 'siem-reap', 'preah-sihanouk', 'battambang'],
  relatedLandmarkIds: ['independence-monument', 'tuol-sleng-museum', 'choeung-ek'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['chandler-vickery-history', 'dccam', 'eccc-cambodia', 'unesco-memorial-sites-2025', 'bophana-center', 'worldbank-cambodia'],
  chapters: [
    {
      id: 'independence-and-sangkum',
      number: 1,
      title: {
        en: 'Independence (1953) and the Sangkum Reastr Niyum Era (1955–1970)',
        km: 'ឯករាជ្យជាតិ (១៩៥៣) និងសម័យសង្គមរាស្ត្រនិយម (១៩៥៥–១៩៧០)',
      },
      subtitle: {
        en: 'Nation-building, public education, Vann Molyvann’s New Khmer Architecture, and Cambodia’s golden age of cinema and music',
        km: 'ការកសាងជាតិ ការអប់រំសាធារណៈ ស្ថាបត្យកម្មខ្មែរទំនើបរបស់លោក វណ្ណ ម៉ូលីវណ្ណ និងយុគមាសនៃភាពយន្ត និងតន្ត្រីខ្មែរ',
      },
      quickOverview: {
        en: 'After gaining independence on November 9, 1953, Cambodia under the Sangkum Reastr Niyum expanded schools and universities, opened the deep-water port of Sihanoukville, and nurtured New Khmer Architecture (Vann Molyvann) alongside celebrated cinema and music.',
        km: 'ក្រោយឯករាជ្យថ្ងៃ ៩ វិច្ឆិកា ១៩៥៣ សម័យសង្គមរាស្ត្រនិយមបានពង្រីកសាលារៀននិងសាកលវិទ្យាល័យ កសាងកំពង់ផែព្រះសីហនុ និងជំរុញស្ថាបត្យកម្មខ្មែរទំនើបរបស់លោក វណ្ណ ម៉ូលីវណ្ណ រួមជាមួយភាពយន្តនិងតន្ត្រីដ៏រុងរឿង។',
      },
      mapFocus: {
        label: { en: 'Independence Monument, Phnom Penh', km: 'វិមានឯករាជ្យ រាជធានីភ្នំពេញ' },
        coordinates: [104.928, 11.556],
        zoom: 14,
        provinceId: 'phnom-penh',
        landmarkId: 'independence-monument',
      },
      sourceIds: ['chandler-vickery-history', 'bophana-center'],
      relatedFigureIds: ['norodom-sihanouk', 'vann-molyvann', 'sinn-sisamouth'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1953-independence', 'evt-1964-olympic-stadium'],
      sections: [
        {
          id: 'sangkum-modernism',
          heading: {
            en: 'New Khmer Architecture, Education, and Cultural Creativity',
            km: 'ស្ថាបត្យកម្មខ្មែរទំនើប ការអប់រំ និងភាពច្នៃប្រឌិតវប្បធម៌',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['chandler-vickery-history', 'bophana-center'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['independence-monument'],
          relatedProvinceIds: ['phnom-penh', 'preah-sihanouk'],
          paragraphs: [
            {
              en: 'Following independence in November 1953 and the 1954 Geneva Conference, Prince Norodom Sihanouk abdicated the throne in 1955 to form the Sangkum Reastr Niyum (Popular Socialist Community), governing Cambodia until 1970 while pursuing a foreign policy of neutrality amid escalating Cold War tensions in neighboring Vietnam and Laos. Domestically, the state invested heavily in public education—expanding primary and secondary schools across provinces and founding the Royal University of Phnom Penh and Royal University of Fine Arts—while constructing the deep-sea port of Sihanoukville and connecting highways.',
              km: 'ក្រោយឯករាជ្យខែវិច្ឆិកា ឆ្នាំ ១៩៥៣ សម្តេចព្រះនរោត្តម សីហនុ បានដាក់រាជ្យនៅឆ្នាំ ១៩៥៥ ដើម្បីបង្កើតចលនាសង្គមរាស្ត្រនិយម ដឹកនាំប្រទេសរហូតដល់ឆ្នាំ ១៩៧០ ក្រោមគោលនយោបាយអព្យាក្រឹត្យ។ នៅក្នុងប្រទេស រដ្ឋបានវិនិយោគយ៉ាងខ្លាំងលើការអប់រំ ដោយពង្រីកសាលារៀនគ្រប់ខេត្ត និងបង្កើតសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ និងសាកលវិទ្យាល័យភូមិន្ទវិចិត្រសិល្បៈ ព្រមទាំងកសាងកំពង់ផែទឹកជ្រៅព្រះសីហនុ។',
            },
            {
              en: 'Culturally, the 1950s and 1960s produced an iconic synthesis of Cambodian heritage and international modernism. Chief State Architect Vann Molyvann (1926–2017)—trained in Paris and deeply attentive to Cambodia’s monsoon climate and Angkorian spatial traditions—pioneered "New Khmer Architecture" in landmarks including the Independence Monument (1958, inspired by the lotus bud of Banteay Srei), the Chaktomuk Conference Hall (1961), and the National Olympic Stadium (1964), using elevated stilts, cross-ventilation, and reflecting basins for natural passive cooling. Simultaneously, Cambodian popular music (led by vocalists and composers such as Sinn Sisamouth, Ros Serey Sothea, and Pen Ran) and cinema thrived—archives today carefully safeguarded by the Bophana Audiovisual Resource Center.',
              km: 'ផ្នែកវប្បធម៌ ទសវត្សរ៍ ១៩៥០ និង ១៩៦០ បានបង្កើតសំយោគដ៏អស្ចារ្យរវាងមរតកខ្មែរ និងទំនើបកម្មអន្តរជាតិ។ ស្ថាបត្យករឯក លោក វណ្ណ ម៉ូលីវណ្ណ (១៩២៦–២០១៧) បានបង្កើត «ស្ថាបត្យកម្មខ្មែរទំនើប» តាមរយៈវិមានឯករាជ្យ (១៩៥៨ យកលំនាំតាមផ្កាឈូកប្រាសាទបន្ទាយស្រី) សាលមហោស្រពចតុមុខ (១៩៦១) និងពហុកីឡដ្ឋានជាតិអូឡាំពិក (១៩៦៤) ដោយប្រើប្រព័ន្ធខ្យល់ចេញចូលធម្មជាតិ និងអាងទឹកត្រជាក់។ ទន្ទឹមនឹងនេះ តន្ត្រីសម័យខ្មែរ (ដូចជា ស៊ីន ស៊ីសាមុត រស់ សេរីសុទ្ធា និងប៉ែន រ៉ន) និងភាពយន្តខ្មែរបានរីកចម្រើនយ៉ាងខ្លាំង។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Vann Molyvann’s New Khmer Architecture blended modernist engineering with passive tropical cooling and Angkorian symbolism.',
          km: 'ស្ថាបត្យកម្មខ្មែរទំនើបរបស់លោក វណ្ណ ម៉ូលីវណ្ណ រួមបញ្ចូលវិស្វកម្មទំនើបជាមួយការសម្របអាកាសធាតុត្រូពិក និងនិមិត្តសញ្ញាអង្គរ។',
        },
      ],
    },
    {
      id: 'conflict-khmer-rouge-memorialization',
      number: 2,
      title: {
        en: 'Civil Conflict and the Democratic Kampuchea Era (1970–1979)',
        km: 'សង្គ្រាមស៊ីវិល និងរបបកម្ពុជាប្រជាធិបតេយ្យ (១៩៧០–១៩៧៩)',
      },
      subtitle: {
        en: 'Neutral, evidence-based history grounded in ECCC judicial findings, DC-Cam archives, and the 2025 UNESCO Memorial Sites',
        km: 'ប្រវត្តិសាស្ត្រផ្អែកលើភស្តុតាងអព្យាក្រឹត្យពីតុលាការ ECCC បណ្ណសារ DC-Cam និងទីតាំងរំឭកការចងចាំ UNESCO ឆ្នាំ ២០២៥',
      },
      quickOverview: {
        en: 'Escalating Cold War spillover and the 1970–1975 civil war led to the Khmer Rouge regime (Democratic Kampuchea, April 1975 – January 1979), during which an estimated 1.7 to 2 million people died from execution, forced labor, starvation, and lack of medical care.',
        km: 'ឥទ្ធិពលសង្គ្រាមត្រជាក់ និងសង្គ្រាមស៊ីវិលឆ្នាំ ១៩៧០–១៩៧៥ បាននាំទៅដល់របបកម្ពុជាប្រជាធិបតេយ្យ (មេសា ១៩៧៥ – មករា ១៩៧៩) ដែលបណ្តាលឱ្យប្រជាជនប្រមាណ ១,៧ ដល់ ២ លាននាក់បាត់បង់ជីវិតដោយការសម្លាប់ ការងារបង្ខំ ភាពអត់ឃ្លាន និងខ្វះថ្នាំព្យាបាល។',
      },
      mapFocus: {
        label: { en: 'Tuol Sleng & Choeung Ek Memorial Sites', km: 'សារមន្ទីរទួលស្លែង និងមជ្ឈមណ្ឌលជើងឯក' },
        coordinates: [104.918, 11.549],
        zoom: 13,
        provinceId: 'phnom-penh',
        landmarkId: 'tuol-sleng-museum',
      },
      sourceIds: ['dccam', 'eccc-cambodia', 'unesco-memorial-sites-2025', 'chandler-vickery-history'],
      relatedFigureIds: [],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1975-democratic-kampuchea', 'evt-1979-fall-khmer-rouge', 'evt-2025-unesco-memorials'],
      sections: [
        {
          id: 'historical-record-1970-1979',
          heading: {
            en: 'Humanitarian Impact, Documentation, and Memorialization',
            km: 'ផលប៉ះពាល់មនុស្សធម៌ ការចងក្រងឯកសារ និងការរំឭកការចងចាំ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['dccam', 'eccc-cambodia', 'unesco-memorial-sites-2025'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['tuol-sleng-museum', 'choeung-ek'],
          relatedProvinceIds: ['phnom-penh'],
          paragraphs: [
            {
              en: 'In March 1970, Prince Sihanouk was deposed in a coup led by General Lon Nol, inaugurating the Khmer Republic amid a devastating five-year civil war compounded by heavy foreign aerial bombardment across eastern and central Cambodia. Hundreds of thousands of rural civilians were displaced into overcrowded cities while agricultural production collapsed.',
              km: 'នៅខែមីនា ឆ្នាំ ១៩៧០ សម្តេច នរោត្តម សីហនុ ត្រូវបានទម្លាក់ពីតំណែងដោយរដ្ឋប្រហារដឹកនាំដោយឧត្តមសេនីយ៍ លន់ នល់ ដែលបង្កើតរបបសាធារណរដ្ឋខ្មែរ ចំពេលសង្គ្រាមស៊ីវិលដ៏បំផ្លិចបំផ្លាញរយៈពេលប្រាំឆ្នាំ និងការទម្លាក់គ្រាប់បែកពីលើអាកាសយ៉ាងធ្ងន់ធ្ងរ។',
            },
            {
              en: 'On April 17, 1975, forces of the Communist Party of Kampuchea (Khmer Rouge) entered Phnom Penh and established Democratic Kampuchea under Pol Pot. The regime immediately evacuated cities, abolished currency, markets, formal schooling, and organized religion, and imposed forced agricultural collectivization across the country. Based on demographic studies and judicial findings of the Extraordinary Chambers in the Courts of Cambodia (ECCC—the hybrid UN-Cambodian tribunal operating 2006–2022), an estimated 1.7 to 2 million Cambodians—nearly one-quarter of the population—perished between April 1975 and January 1979 due to starvation, exhaustion, untreated disease, and systematic executions, alongside targeted persecution of Cham Muslims, ethnic Vietnamese, Buddhist monks, intellectuals, and artists.',
              km: 'នៅថ្ងៃទី ១៧ ខែមេសា ឆ្នាំ ១៩៧៥ កងកម្លាំងបក្សកុម្មុយនិស្តកម្ពុជា (ខ្មែរក្រហម) បានចូលកាន់កាប់ទីក្រុងភ្នំពេញ និងបង្កើតរបបកម្ពុជាប្រជាធិបតេយ្យ។ របបនេះបានជម្លៀសប្រជាជនចេញពីទីក្រុងភ្លាមៗ លុបបំបាត់រូបិយប័ណ្ណ ទីផ្សារ សាលារៀន និងសាសនា ព្រមទាំងដាក់ប្រព័ន្ធការងាររួមដោយបង្ខំ។ យោងតាមការសិក្សាប្រជាសាស្ត្រ និងសេចក្តីសម្រេចរបស់អង្គជំនុំជម្រះវិសាមញ្ញក្នុងតុលាការកម្ពុជា (ECCC) ប្រជាជនប្រមាណ ១,៧ ដល់ ២ លាននាក់ (ជិតមួយភាគបួននៃប្រជាជនសរុប) បានស្លាប់ចន្លោះខែមេសា ឆ្នាំ ១៩៧៥ ដល់ខែមករា ឆ្នាំ ១៩៧៩។',
            },
            {
              en: 'Following the regime’s collapse on January 7, 1979, survivors, historians, and institutions such as the Documentation Center of Cambodia (DC-Cam) worked tirelessly to preserve records and educate younger generations so atrocities are never repeated. In July 2025, UNESCO inscribed "Cambodian Memorial Sites: From centres of repression to places of peace and reflection" (encompassing former prison M-13, Tuol Sleng Genocide Museum / S-21, and Choeung Ek Genocidal Center) on the World Heritage List as a global testament to remembrance and peace.',
              km: 'ក្រោយការដួលរលំនៃរបបនេះនៅថ្ងៃទី ៧ ខែមករា ឆ្នាំ ១៩៧៩ អ្នករស់រានមានជីវិត និងស្ថាប័នដូចជាមជ្ឈមណ្ឌលឯកសារកម្ពុជា (DC-Cam) បានខិតខំរក្សាទុកភស្តុតាងប្រវត្តិសាស្ត្រ និងអប់រំជំនាន់ក្រោយដើម្បីការពារសន្តិភាព។ នៅខែកក្កដា ឆ្នាំ ២០២៥ អង្គការ UNESCO បានចុះបញ្ជី «ទីតាំងរំឭកការចងចាំនៅកម្ពុជា» (រួមមាន ម-១៣ សារមន្ទីរទួលស្លែង និងមជ្ឈមណ្ឌលជើងឯក) ជាបេតិកភណ្ឌពិភពលោក ដើម្បីជាសក្ខីភាពនៃការចងចាំ និងសន្តិភាព។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'The ECCC (2006–2022) and DC-Cam provide the verified legal and documentary record of Democratic Kampuchea (1975–1979).',
          km: 'តុលាការ ECCC និងមជ្ឈមណ្ឌល DC-Cam រក្សាទុកកំណត់ត្រាច្បាប់ និងឯកសារប្រវត្តិសាស្ត្រអំពីសម័យកម្ពុជាប្រជាធិបតេយ្យ (១៩៧៥–១៩៧៩)។',
        },
        {
          en: 'In July 2025, UNESCO inscribed M-13, Tuol Sleng, and Choeung Ek as Cambodian Memorial Sites for peace and reflection.',
          km: 'នៅខែកក្កដា ឆ្នាំ ២០២៥ អង្គការ UNESCO បានចុះបញ្ជី ម-១៣ ទួលស្លែង និងជើងឯក ជាទីតាំងរំឭកការចងចាំបេតិកភណ្ឌពិភពលោក។',
        },
      ],
    },
    {
      id: 'peace-reconstruction-contemporary',
      number: 3,
      title: {
        en: 'Recovery, the 1991 Paris Peace Agreements, and Contemporary Cambodia',
        km: 'ការស្តារប្រទេស កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស ១៩៩១ និងកម្ពុជាបច្ចុប្បន្ន',
      },
      subtitle: {
        en: 'Rebuilding schools and arts after 1979, UNTAC, the 1993 Constitution, and global heritage leadership',
        km: 'ការកសាងសាលារៀននិងសិល្បៈក្រោយឆ្នាំ ១៩៧៩ អ៊ុនតាក់ រដ្ឋធម្មនុញ្ញឆ្នាំ ១៩៩៣ និងតួនាទីអភិរក្សបេតិកភណ្ឌពិភពលោក',
      },
      quickOverview: {
        en: 'From extreme devastation in 1979, Cambodia moved through regional conflict to the October 23, 1991 Paris Peace Agreements, UN-supervised 1993 elections, restoration of the constitutional monarchy, and major strides in literacy, infrastructure, and UNESCO heritage preservation.',
        km: 'ចេញពីភាពខ្ទេចខ្ទាំនៅឆ្នាំ ១៩៧៩ កម្ពុជាបានឈានដល់កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីសថ្ងៃ ២៣ តុលា ១៩៩១ ការបោះឆ្នោតឆ្នាំ ១៩៩៣ ការស្តារព្រះរាជាណាចក្រអាស្រ័យរដ្ឋធម្មនុញ្ញ និងការរីកចម្រើនផ្នែកអប់រំ ហេដ្ឋារចនាសម្ព័ន្ធ និងបេតិកភណ្ឌ UNESCO។',
      },
      sourceIds: ['chandler-vickery-history', 'unesco-angkor', 'unesco-ich-kh', 'worldbank-cambodia', 'nis-cips-2024'],
      relatedFigureIds: ['norodom-sihanouk', 'chheng-phon'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1991-paris-peace', 'evt-1992-angkor-unesco', 'evt-1993-constitution'],
      sections: [
        {
          id: 'paris-peace-to-present',
          heading: {
            en: 'From Peace Accords to Cultural and Economic Renewal',
            km: 'ពីកិច្ចព្រមព្រៀងសន្តិភាព ដល់ការរស់ឡើងវិញនៃវប្បធម៌ និងសេដ្ឋកិច្ច',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['chandler-vickery-history', 'unesco-angkor', 'unesco-ich-kh', 'nis-cips-2024'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['angkor-wat', 'preah-vihear-temple', 'sambor-prei-kuk', 'koh-ker'],
          relatedProvinceIds: ['phnom-penh', 'siem-reap'],
          paragraphs: [
            {
              en: 'Throughout the 1980s, surviving Cambodian teachers, monks, doctors, and master artists—such as dramatist and former Minister of Culture Chheng Phon—began rebuilding schools, monasteries, and classical dance troupes from memory amid ongoing border conflict and international isolation. On October 23, 1991, nineteen nations and the Cambodian factions signed the Paris Peace Agreements, establishing the United Nations Transitional Authority in Cambodia (UNTAC) to oversee refugee repatriation and the May 1993 national elections, leading to the promulgation of the 1993 Constitution and the restoration of the Kingdom of Cambodia as a constitutional monarchy.',
              km: 'ក្នុងទសវត្សរ៍ ១៩៨០ គ្រូបង្រៀន ព្រះសង្ឃ គ្រូពេទ្យ និងសិល្បករជើងចាស់ដែលនៅរស់រានមានជីវិត ដូចជាលោក ឆេង ផុន បានចាប់ផ្តើមកសាងសាលារៀន វត្តអារាម និងក្រុមរបាំបុរាណឡើងវិញពីការចងចាំ។ នៅថ្ងៃទី ២៣ ខែតុលា ឆ្នាំ ១៩៩១ ប្រទេសចំនួន ១៩ និងភាគីកម្ពុជាបានចុះហត្ថលេខាលើកិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស បង្កើតអាជ្ញាធរបណ្តោះអាសន្នអង្គការសហប្រជាជាតិ (UNTAC) និងការបោះឆ្នោតឆ្នាំ ១៩៩៣ ដែលនាំទៅដល់រដ្ឋធម្មនុញ្ញឆ្នាំ ១៩៩៣ និងការស្តារព្រះរាជាណាចក្រកម្ពុជា។',
            },
            {
              en: 'In December 1992, UNESCO inscribed Angkor on the World Heritage List, followed by the creation of ICC-Angkor (1993) and the APSARA National Authority (1995)—turning Angkor into one of the world’s flagship models of international heritage conservation. Subsequent inscriptions recognized Preah Vihear (2008), Sambor Prei Kuk (2017), Koh Ker (2023), and the Cambodian Memorial Sites (2025), alongside seven UNESCO Intangible Cultural Heritage traditions from the Royal Ballet and Sbek Thom to Krama weaving (2024). By the 2024 Inter-Censal Population Survey (NIS), Cambodia’s population reached over 17.2 million across 25 provincial-level divisions, balancing rapid urbanization, agriculture, textiles, and tourism with the vital work of environmental stewardship and historical education.',
              km: 'នៅខែធ្នូ ឆ្នាំ ១៩៩២ អង្គការ UNESCO បានចុះបញ្ជីតំបន់អង្គរជាបេតិកភណ្ឌពិភពលោក បន្តដោយការបង្កើតគណៈកម្មាធិការ ICC-Angkor (១៩៩៣) និងអាជ្ញាធរជាតិអប្សរា (១៩៩៥)។ បន្ទាប់មកមានការចុះបញ្ជីប្រាសាទព្រះវិហារ (២០០៨) សំបូរព្រៃគុក (២០១៧) កោះកេរ (២០២៣) និងទីតាំងរំឭកការចងចាំ (២០២៥) រួមជាមួយបេតិកភណ្ឌវប្បធម៌អរូបីចំនួន ៧ រហូតដល់ក្រមាខ្មែរ (២០២៤)។ យោងតាមអង្កេតចន្លោះជំរឿនឆ្នាំ ២០២៤ (NIS) កម្ពុជាមានប្រជាជនជាង ១៧,២ លាននាក់ ឆ្លងកាត់ ២៥ រាជធានី-ខេត្ត ដោយកំពុងអភិវឌ្ឍទាំងសេដ្ឋកិច្ច ការអភិរក្សបរិស្ថាន និងការអប់រំប្រវត្តិសាស្ត្រ។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'The October 23, 1991 Paris Peace Agreements enabled the 1993 Constitution and Cambodia’s reintegration into the international community.',
          km: 'កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីស ២៣ តុលា ១៩៩១ បានបើកផ្លូវដល់រដ្ឋធម្មនុញ្ញឆ្នាំ ១៩៩៣ និងការសមាហរណកម្មអន្តរជាតិ។',
        },
        {
          en: 'Cambodia now safeguards 5 UNESCO World Heritage Sites and 7 Intangible Cultural Heritage traditions.',
          km: 'បច្ចុប្បន្នកម្ពុជាមានបេតិកភណ្ឌពិភពលោក UNESCO ចំនួន ៥ និងបេតិកភណ្ឌវប្បធម៌អរូបីចំនួន ៧។',
        },
      ],
    },
  ],
};
