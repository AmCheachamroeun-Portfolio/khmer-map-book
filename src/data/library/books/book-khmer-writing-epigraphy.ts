import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_KHMER_WRITING_EPIGRAPHY: DigitalBook = {
  id: 'book-khmer-writing-epigraphy',
  bookNumber: 'Language & Script',
  collectionId: 'epigraphy-language',
  depthLevel: 'full-article',
  title: {
    en: 'Khmer Language, Writing History & Ancient Inscriptions',
    km: 'ប្រវត្តិភាសា អក្សរសាស្ត្រខ្មែរ និងសិលាចារឹកបុរាណ',
  },
  subtitle: {
    en: 'From Pallava script and 611 CE Old Khmer steles to palm-leaf manuscripts, Chuon Nath’s Dictionary, and modern Khmer Unicode',
    km: 'ពីអក្សរបល្លវៈ និងសិលាចារឹកខ្មែរបុរាណឆ្នាំ ៦១១ ដល់សាស្ត្រាស្លឹករឹត វចនានុក្រមសម្តេច ជួន ណាត និងយូនីកូដខ្មែរទំនើប',
  },
  introduction: {
    en: 'Khmer is one of the oldest continuously documented languages in Southeast Asia, belonging to the Mon-Khmer branch of the Austroasiatic language family. Over fourteen centuries of surviving stone inscriptions—cataloged in the Corpus of Khmer Inscriptions (CIK-EFEO)—allow linguists to trace the evolution of spoken and written Khmer from 7th-century Pre-Angkorian Old Khmer through classical Angkor, Middle Khmer palm-leaf literature, and modern standardized orthography.',
    km: 'ភាសាខ្មែរគឺជាភាសាដ៏ចំណាស់បំផុតមួយនៅអាស៊ីអាគ្នេយ៍ដែលមានឯកសារសរសេរជាប់លាប់ ដោយស្ថិតក្នុងអម្បូរភាសាមន-ខ្មែរនៃត្រកូលអូស្ត្រូអាស៊ី។ សិលាចារឹកថ្មជាងដប់បួនសតវត្ស ដែលចងក្រងក្នុងបញ្ជីសិលាចារឹកខ្មែរ (CIK-EFEO) អនុញ្ញាតឱ្យភាសាវិទូតាមដានការវិវត្តនៃភាសា និងអក្សរខ្មែរ ចាប់ពីភាសាខ្មែរបុរាណសតវត្សទី ៧ សម័យអង្គរ សម័យកណ្តាល រហូតដល់អក្ខរាវិរុទ្ធស្តង់ដារទំនើប។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'sambor-prei-kuk' },
  coverAccent: '#3d4f63',
  periodIds: ['chenla', 'classical-angkor', 'post-angkor', 'modern-cambodia'],
  relatedProvinceIds: ['takeo', 'siem-reap', 'phnom-penh'],
  relatedLandmarkIds: ['phnom-da', 'angkor-wat', 'national-museum-of-cambodia'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['cik-efeo', 'efeo-khmer-history', 'yosothor', 'cks-khmer-studies'],
  chapters: [
    {
      id: 'evolution-of-khmer-script',
      number: 1,
      title: {
        en: 'From Pallava Letters to Old, Middle, and Modern Khmer',
        km: 'ពីអក្សរបល្លវៈ ដល់ភាសាខ្មែរបុរាណ ខ្មែរកណ្តាល និងខ្មែរទំនើប',
      },
      subtitle: {
        en: 'How Cambodian scribes adapted South Indian script to express Austroasiatic phonology, subscripts, and Buddhist scholarship',
        km: 'របៀបដែលអ្នកប្រាជ្ញខ្មែរកែសម្រួលអក្សរឥណ្ឌាខាងត្បូងឱ្យសមស្របនឹងសូរសៀងខ្មែរ ជើងអក្សរ និងគម្ពីរពុទ្ធសាសនា',
      },
      quickOverview: {
        en: 'Adapted from the South Indian Pallava-Grantha script around the 5th–6th centuries CE, Khmer script evolved through Pre-Angkorian Old Khmer (611 CE onward), ornate Angkorian Aksar Chhlieng/Moul styles, Middle Khmer palm-leaf scripts, and the 1938–1967 Khmer Dictionary of Samdech Chuon Nath.',
        km: 'វិវត្តពីអក្សរបល្លវៈនៃឥណ្ឌាខាងត្បូងប្រមាណសតវត្សទី ៥–៦ អក្សរខ្មែរបានអភិវឌ្ឍឆ្លងកាត់សម័យមុនអង្គរ (គ.ស. ៦១១) អក្សរឆ្លាក់សម័យអង្គរ សាស្ត្រាស្លឹករឹតសម័យកណ្តាល និងវចនានុក្រមខ្មែររបស់សម្តេចព្រះសង្ឃរាជ ជួន ណាត។',
      },
      sourceIds: ['cik-efeo', 'efeo-khmer-history', 'yosothor'],
      relatedFigureIds: ['chuon-nath', 'indradevi'],
      relatedInscriptionIds: ['k-600', 'k-235', 'ima-38'],
      relatedEventIds: ['evt-k600-oldest-khmer', 'evt-1701-ima38'],
      sections: [
        {
          id: 'linguistic-stages',
          heading: {
            en: 'Three Great Historical Stages of Written Khmer',
            km: 'ដំណាក់កាលប្រវត្តិសាស្ត្រធំៗទាំងបីនៃភាសាខ្មែរ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['cik-efeo', 'efeo-khmer-history'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['angkor-wat', 'national-museum-of-cambodia'],
          relatedProvinceIds: ['takeo', 'siem-reap', 'phnom-penh'],
          paragraphs: [
            {
              en: 'Historical linguists divide documented Khmer into three major eras: (1) Old Khmer (7th–14th centuries CE), attested in over 1,200 stone inscriptions alongside Sanskrit; (2) Middle Khmer (15th–18th centuries CE), preserved in the Inscriptions Modernes d’Angkor (IMA) and palm-leaf manuscripts, during which the language underwent a profound phonological shift—replacing voiced initial stops with the modern two-series vowel register system (a-series and o-series) while absorbing rich Pali Buddhist vocabulary; and (3) Modern Khmer (19th century–present), standardized through print publishing and Samdech Chuon Nath’s landmark Khmer Dictionary (first published 1938, 5th edition 1967).',
              km: 'ភាសាវិទូប្រវត្តិសាស្ត្របែងចែកភាសាខ្មែរជាបីសម័យកាលធំៗ៖ (១) ភាសាខ្មែរបុរាណ (សតវត្សទី ៧–១៤) មានភស្តុតាងក្នុងសិលាចារឹកថ្មជាង ១.២០០ ផ្ទាំង; (២) ភាសាខ្មែរកណ្តាល (សតវត្សទី ១៥–១៨) រក្សាទុកក្នុងសិលាចារឹក IMA និងសាស្ត្រាស្លឹករឹត ដែលជាសម័យភាសាខ្មែរប្តូរប្រព័ន្ធសូរសៀងទៅជាព្យញ្ជនៈអឃោសៈ-ឃោសៈ និងទទួលពាក្យបាលីពុទ្ធសាសនា; និង (៣) ភាសាខ្មែរទំនើប (សតវត្សទី ១៩–បច្ចុប្បន្ន) ដែលត្រូវបានកំណត់ស្តង់ដារតាមរយៈវចនានុក្រមខ្មែររបស់សម្តេចព្រះសង្ឃរាជ ជួន ណាត។',
            },
            {
              en: 'As an abugida writing system featuring 33 consonants, subscript consonant forms (cheung aksar), dependent vowels written above, below, before, or surrounding consonants, and no spaces between individual words (spaces instead mark clause and phrase boundaries), Khmer typography also influenced the creation of the Thai and Lao scripts from the 13th century onward. Preserving faithful Unicode NFC encoding and HarfBuzz shaping in digital tools—such as avoiding artificial letter-spacing that breaks subscript clusters—remains vital for modern Khmer digital heritage.',
              km: 'ជាប្រព័ន្ធអក្សរដែលមានព្យញ្ជនៈ ៣៣ តួ ជើងអក្សរ ស្រៈនិស្ស័យនៅជុំវិញព្យញ្ជនៈ និងគ្មានការដកឃ្លារវាងពាក្យនីមួយៗ អក្សរខ្មែរក៏បានជះឥទ្ធិពលដល់ការបង្កើតអក្សរថៃ និងឡាវចាប់ពីសតវត្សទី ១៣ មកដែរ។ ការប្រើប្រាស់យូនីកូដ NFC ត្រឹមត្រូវ និងមិនបន្ថែមចន្លោះអក្សរ (letter-spacing) ដែលបំបែកជើងអក្សរ គឺជាកត្តាសំខាន់សម្រាប់បេតិកភណ្ឌឌីជីថលខ្មែរទំនើប។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Over 1,200 inscriptions document Old Khmer (7th–14th c.), while Middle Khmer (15th–18th c.) formed Cambodia’s modern dual vowel-register system.',
          km: 'សិលាចារឹកជាង ១.២០០ ផ្ទាំងកត់ត្រាភាសាខ្មែរបុរាណ រីឯភាសាខ្មែរកណ្តាលបានបង្កើតប្រព័ន្ធសូរសៀងអឃោសៈ-ឃោសៈទំនើប។',
        },
      ],
    },
  ],
};
