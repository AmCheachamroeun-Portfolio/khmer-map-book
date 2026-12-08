import histMediaRaw from '@/data/generated/historical-media.json';
import type { HistoricalComparison } from '@/schemas/experiences.schema';

type HistMediaMap = Record<
  string,
  {
    src: string;
    thumbSrc: string;
    width: number;
    height: number;
    photographer: string;
    license: string;
    sourceUrl: string;
    wikimediaFile: string;
  }
>;

export const HISTORICAL_MEDIA = histMediaRaw as unknown as HistMediaMap;

export const HISTORICAL_COMPARISONS: HistoricalComparison[] = [
  {
    id: 'angkor-wat-1866-vs-now',
    landmarkId: 'angkor-wat',
    title: {
      en: 'Angkor Wat Western Facade — 1866 vs. Contemporary',
      km: 'មុខខាងលិចប្រាសាទអង្គរវត្ត — ឆ្នាំ ១៨៦៦ ធៀបនឹងបច្ចុប្បន្ន',
    },
    thenYear: '1866',
    nowYear: '2018',
    thenMediaKey: 'angkor-wat-1866-gsell',
    nowPhotoIndex: 0,
    thenCaption: {
      en: 'Albumen print by Émile Gsell (1866), among the earliest photographs ever taken of Angkor Wat (Metropolitan Museum of Art, CC0).',
      km: 'រូបថតប្រវត្តិសាស្ត្រដោយ Émile Gsell (ឆ្នាំ ១៨៦៦) រក្សាទុកនៅសារមន្ទីរ Metropolitan Museum of Art។',
    },
    nowCaption: {
      en: 'Contemporary sunrise view showing the cleared lawn, restored causeway, and reflection basin managed by APSARA National Authority.',
      km: 'ទិដ្ឋភាពបច្ចុប្បន្ននាពេលថ្ងៃរះបង្ហាញពីការអភិរក្ស និងថែទាំដោយអាជ្ញាធរជាតិអប្សរា។',
    },
    historicalExplanation: {
      en: 'When Émile Gsell and John Thomson photographed Angkor Wat in 1866, tropical forest and monastic timber huts stood close to the western galleries. Over 150 years of careful conservation have cleared encroaching vegetation and stabilized the sandstone towers while preserving living Buddhist reverence.',
      km: 'នៅឆ្នាំ ១៨៦៦ ព្រៃឈើដុះជិតជញ្ជាំងប្រាសាទ។ អស់រយៈពេលជាង ១៥០ ឆ្នាំនៃការអភិរក្ស ប្រាង្គប្រាសាទ និងស្ពានហាលត្រូវបានជួសជុល និងថែរក្សាឱ្យគង់វង្ស។',
    },
    alignmentNote: {
      en: 'Note: Camera positions and focal lengths differ between the 1866 glass-plate photograph and the modern reflection-pond photograph; the slider offers a visual historical juxtaposition rather than exact pixel registration.',
      km: 'កំណត់ចំណាំ៖ ទីតាំងកាមេរ៉ាឆ្នាំ ១៨៦៦ និងបច្ចុប្បន្នមានមុំថតខុសគ្នាបន្តិច ដោយស្លាយដឺប្រើសម្រាប់ប្រៀបធៀបទិដ្ឋភាពប្រវត្តិសាស្ត្រ។',
    },
    sourceIds: ['unesco-angkor', 'apsara-authority', 'wikimedia-commons'],
  },
  {
    id: 'terrace-elephants-1866-vs-now',
    landmarkId: 'terrace-of-the-elephants',
    title: {
      en: 'Terrace of the Elephants — 1866 vs. Contemporary',
      km: 'ព្រះលានជល់ដំរី — ឆ្នាំ ១៨៦៦ ធៀបនឹងបច្ចុប្បន្ន',
    },
    thenYear: '1866',
    nowYear: 'Contemporary',
    thenMediaKey: 'terrace-elephants-1866-thomson',
    nowPhotoIndex: 0,
    thenCaption: {
      en: 'Archival 1866 photograph by Scottish pioneer John Thomson showing sculpted elephants partially enveloped by dense Angkor Thom forest (Wellcome Collection, CC BY 4.0).',
      km: 'រូបថតឆ្នាំ ១៨៦៦ ដោយលោក John Thomson បង្ហាញពីចម្លាក់ដំរីក្នុងព្រៃក្រាស់ក្រុងអង្គរធំ។',
    },
    nowCaption: {
      en: 'Contemporary view of the restored ceremonial terrace fronting the cleared Royal Square of Angkor Thom.',
      km: 'ទិដ្ឋភាពបច្ចុប្បន្ននៃព្រះលានជល់ដំរីដែលត្រូវបានសម្អាត និងជួសជុលយ៉ាងស្អាត។',
    },
    historicalExplanation: {
      en: 'John Thomson’s 1866 plates were among the very first photographs to reveal Angkor Thom’s sculpted civic terraces to global scholars, preceding systematic clearing and stabilization in the early 20th century.',
      km: 'រូបថតឆ្នាំ ១៨៦៦ របស់លោក John Thomson ជាឯកសារដំបូងបង្ហាញពីភាពអស្ចារ្យនៃព្រះលានជល់ដំរីមុនពេលជួសជុលនៅសតវត្សទី២០។',
    },
    alignmentNote: {
      en: 'Note: Captured from slightly different vantage points along the 350-meter terrace wall.',
      km: 'កំណត់ចំណាំ៖ ថតពីមុំខុសគ្នាបន្តិចតាមបណ្តោយជញ្ជាំងព្រះលានប្រវែង ៣៥០ ម៉ែត្រ។',
    },
    sourceIds: ['unesco-angkor', 'wikimedia-commons'],
  },
  {
    id: 'royal-palace-1900-vs-now',
    landmarkId: 'royal-palace',
    title: {
      en: 'Royal Palace Throne Hall, Phnom Penh — c. 1900 vs. Contemporary',
      km: 'ព្រះទីនាំងទេវាវិនិច្ឆ័យ ភ្នំពេញ — ប្រហែលឆ្នាំ ១៩០០ ធៀបនឹងបច្ចុប្បន្ន',
    },
    thenYear: 'c. 1900',
    nowYear: 'Contemporary',
    thenMediaKey: 'royal-palace-1900-throne-hall',
    nowPhotoIndex: 0,
    thenCaption: {
      en: 'Archival photograph of the original timber Throne Hall (built 1869–1870 under King Norodom) taken before 1910 (Public Domain).',
      km: 'រូបថតប្រវត្តិសាស្ត្រមុនឆ្នាំ ១៩១០ បង្ហាញពីព្រះទីនាំងទេវាវិនិច្ឆ័យដើមធ្វើពីឈើក្រោមរាជ្យព្រះបាទនរោត្តម។',
    },
    nowCaption: {
      en: 'The present masonry-and-gilded-spire Throne Hall reconstructed in 1917–1919 under King Sisowath.',
      km: 'ព្រះទីនាំងទេវាវិនិច្ឆ័យបច្ចុប្បន្នដែលកសាងឡើងវិញក្នុងឆ្នាំ ១៩១៧–១៩១៩ ក្រោមរាជ្យព្រះបាទស៊ីសុវត្ថិ។',
    },
    historicalExplanation: {
      en: 'The original 1870 wooden Throne Hall photographed around 1900 was dismantled in 1915 and replaced in 1917–1919 by the soaring reinforced-masonry Preah Tineang Tevea Vinichhay standing today, crowned by its 59-meter four-faced central tower inspired by Bayon.',
      km: 'ព្រះទីនាំងឈើដើមត្រូវបានជំនួសដោយសំណង់បេតុងដ៏មាំទាំមានកំពូលកម្ពស់ ៥៩ ម៉ែត្ររចនាបថបាយ័នក្នុងឆ្នាំ ១៩១៧–១៩១៩។',
    },
    alignmentNote: {
      en: 'Note: Shows two distinct architectural generations on the exact same ceremonial compound axis.',
      km: 'កំណត់ចំណាំ៖ បង្ហាញពីស្ថាបត្យកម្មពីរជំនាន់នៅលើទីតាំងព្រះបរមរាជវាំងតែមួយ។',
    },
    sourceIds: ['odc-cambodia', 'wikimedia-commons'],
  },
];

export function getComparisonsForLandmark(landmarkId: string): HistoricalComparison[] {
  return HISTORICAL_COMPARISONS.filter((c) => c.landmarkId === landmarkId);
}
