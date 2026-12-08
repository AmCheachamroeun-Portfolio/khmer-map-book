import type { TempleArchitectureGuide } from '@/schemas/experiences.schema';

export const TEMPLE_ARCHITECTURE_GUIDES: Record<string, TempleArchitectureGuide> = {
  'angkor-wat': {
    landmarkId: 'angkor-wat',
    title: {
      en: 'Architectural Anatomy of Angkor Wat',
      km: 'រចនាសម្ព័ន្ធស្ថាបត្យកម្មប្រាសាទអង្គរវត្ត',
    },
    intro: {
      en: 'Select any numbered architectural marker on this photograph of Angkor Wat to inspect its verified structural and cosmological components.',
      km: 'ជ្រើសរើសចំណុចសម្គាល់លើរូបភាពប្រាសាទអង្គរវត្តដើម្បីស្វែងយល់ពីធាតុស្ថាបត្យកម្ម និងអត្ថន័យចក្រវាឡ។',
    },
    photoIndex: 0,
    hotspots: [
      {
        id: 'central-quincunx',
        xPercent: 52,
        yPercent: 34,
        category: 'tower',
        title: { en: 'Central Lotus-Bud Tower (Prasat)', km: 'ប្រាង្គកណ្តាលរាងផ្កាឈូក' },
        explanation: {
          en: 'Rising 65 meters above ground, the central sanctuary tower sits surrounded by four corner towers in a quincunx representing the five sacred peaks of Mount Meru, center of the Hindu-Buddhist cosmos.',
          km: 'មានកម្ពស់ ៦៥ ម៉ែត្រពីដី ប្រាង្គកណ្តាលព័ទ្ធដោយប្រាង្គជ្រុងទាំងបួន តំណាងឱ្យកំពូលទាំងប្រាំនៃភ្នំព្រះសុមេរុ។',
        },
        glossaryTermId: 'prasat',
      },
      {
        id: 'corbelled-galleries',
        xPercent: 31,
        yPercent: 54,
        category: 'gallery',
        title: { en: 'Concentric Bas-Relief Galleries', km: 'ថែវចម្លាក់លៀនព័ទ្ធជុំវិញ' },
        explanation: {
          en: 'Over 600 linear meters of continuous corbel-vaulted sandstone galleries house carved narrative reliefs—including the Churning of the Ocean of Milk, Battle of Kurukshetra, and royal processions of Suryavarman II.',
          km: 'ថែវថ្មភក់ប្រវែងជាង ៦០០ ម៉ែត្រផ្ទុកចម្លាក់លៀនរឿងកូរសមុទ្រទឹកដោះ មហាភារតៈ និងក្បួនព្យុហយាត្រាព្រះបាទសូរ្យវរ្ម័នទី២។',
        },
        glossaryTermId: 'bas-relief',
      },
      {
        id: 'reflection-basin',
        xPercent: 56,
        yPercent: 78,
        category: 'symbolism',
        title: { en: 'Northern Reflection Basin & Hydraulic Axis', km: 'ស្រះទឹកឆ្លុះពន្លឺ និងអ័ក្សធារាសាស្ត្រ' },
        explanation: {
          en: 'Flanking the western axial causeway, twin reflection ponds mirror the five towers while forming part of a calibrated groundwater system that stabilizes Angkor Wat’s sandstone foundations across wet and dry seasons.',
          km: 'ស្រះទឹកភ្លោះអមស្ពានហាលខាងលិចឆ្លុះបញ្ចាំងប្រាង្គប្រាំ និងជួយរក្សាលំនឹងទឹកក្រោមដីសម្រាប់គ្រឹះប្រាសាទ។',
        },
        glossaryTermId: 'baray',
      },
      {
        id: 'outer-causeway-west',
        xPercent: 18,
        yPercent: 60,
        category: 'entrance',
        title: { en: 'Westward Orientation & Cruciform Terrace', km: 'ទិសបែរមុខទៅខាងលិច និងព្រះលានកាកបាទ' },
        explanation: {
          en: 'Unlike most Angkorian temples facing east, Angkor Wat opens toward the setting sun in the west—traditionally associated with Vishnu and royal funerary commemoration.',
          km: 'ខុសពីប្រាសាទភាគច្រើនដែលបែរទៅកើត អង្គរវត្តបែរមុខទៅទិសខាងលិចដែលផ្សារភ្ជាប់នឹងព្រះវិស្ណុ។',
        },
      },
    ],
    sourceIds: ['unesco-angkor', 'apsara-authority'],
  },
  bayon: {
    landmarkId: 'bayon',
    title: {
      en: 'Architectural Anatomy of Bayon',
      km: 'រចនាសម្ព័ន្ធស្ថាបត្យកម្មប្រាសាទបាយ័ន',
    },
    intro: {
      en: 'Explore how Jayavarman VII’s late-12th-century state temple integrates towering sculpted stone faces with dense narrative galleries.',
      km: 'ស្វែងយល់ពីប្រាង្គមុខបួន និងរចនាសម្ព័ន្ធថ្មភក់នៃប្រាសាទបាយ័ន។',
    },
    photoIndex: 0,
    hotspots: [
      {
        id: 'face-towers',
        xPercent: 48,
        yPercent: 34,
        category: 'tower',
        title: { en: 'Four-Faced Cardinal Towers', km: 'ប្រាង្គមុខបួនបែរទៅគ្រប់ទិស' },
        explanation: {
          en: 'Each surviving sandstone tower displays serene half-smiling faces oriented to the four cardinal directions—interpreted as Bodhisattva Avalokiteshvara, royal compassion, or a synthesis of king and cosmos.',
          km: 'ប្រាង្គនីមួយៗមានព្រះភ័ក្ត្រញញឹមស្ងប់ស្ងាត់បែរទៅទិសធំទាំងបួន តំណាងឱ្យព្រហ្មវិហារធម៌ និងព្រះពោធិសត្វលោកេស្វរៈ។',
        },
      },
      {
        id: 'upper-terrace-masonry',
        xPercent: 68,
        yPercent: 62,
        category: 'material',
        title: { en: 'Dry-Jointed Sandstone Ashlar', km: 'ការតម្រៀបថ្មភក់ដោយគ្មានបាយអ' },
        explanation: {
          en: 'Quarried sandstone blocks from Phnom Kulen were fitted dry without mortar, relying on precision-ground faces and gravity interlocking; face reliefs were carved after the towers were assembled.',
          km: 'ដុំថ្មភក់ពីភ្នំគូលែនត្រូវបានតម្រៀបជិតគ្នាដោយគ្មានបាយអ រួចទើបឆ្លាក់ព្រះភ័ក្ត្រនៅលើទីតាំងផ្ទាល់។',
        },
        glossaryTermId: 'sandstone',
      },
      {
        id: 'outer-life-gallery',
        xPercent: 26,
        yPercent: 72,
        category: 'carving',
        title: { en: 'Daily Life & Naval Battle Reliefs', km: 'ចម្លាក់លៀនជីវភាពប្រចាំថ្ងៃ និងសង្គ្រាមជើងទឹក' },
        explanation: {
          en: 'Unlike earlier purely mythological reliefs, Bayon’s outer gallery uniquely depicts ordinary 12th-century Cambodians cooking, fishing, trading in markets, and fighting naval battles on Tonle Sap.',
          km: 'ថែវខាងក្រៅឆ្លាក់បង្ហាញពីជីវភាពពិតរបស់ប្រជាជនខ្មែរនៅសតវត្សទី១២ ដូចជា ផ្សារ ការនេសាទ និងសង្គ្រាមជើងទឹក។',
        },
        glossaryTermId: 'bas-relief',
      },
    ],
    sourceIds: ['unesco-angkor', 'apsara-authority'],
  },
  'banteay-srei': {
    landmarkId: 'banteay-srei',
    title: {
      en: 'Architectural Anatomy of Banteay Srei',
      km: 'រចនាសម្ព័ន្ធស្ថាបត្យកម្មប្រាសាទបន្ទាយស្រី',
    },
    intro: {
      en: 'Examine why this intimate 967 CE pink-sandstone sanctuary is celebrated as the pinnacle of classical Khmer decorative carving.',
      km: 'ស្វែងយល់ពីសិល្បៈថ្មភក់ផ្កាឈូកដ៏ល្អិតល្អន់នៃប្រាសាទបន្ទាយស្រីឆ្នាំ ៩៦៧។',
    },
    photoIndex: 0,
    hotspots: [
      {
        id: 'pink-sandstone',
        xPercent: 50,
        yPercent: 32,
        category: 'material',
        title: { en: 'Fine-Grained Rose Sandstone', km: 'ថ្មភក់ពណ៌ផ្កាឈូកសាច់ម៉ដ្ឋ' },
        explanation: {
          en: 'Harder and denser than the grey sandstone used elsewhere at Angkor, Banteay Srei’s pink quartzose sandstone held razor-sharp undercut carving comparable to woodcarving for over a millennium.',
          km: 'ថ្មភក់ពណ៌ផ្កាឈូកមានសាច់រឹងម៉ដ្ឋ អនុញ្ញាតឱ្យជាងឆ្លាក់ក្បាច់ជ្រៅ និងច្បាស់ដូចចម្លាក់ឈើ។',
        },
        glossaryTermId: 'sandstone',
      },
      {
        id: 'narrative-pediment',
        xPercent: 34,
        yPercent: 52,
        category: 'carving',
        title: { en: 'Triangular Narrative Pediments', km: 'ហោជាងចម្លាក់រឿងទេវកថា' },
        explanation: {
          en: 'Stepped gables framed by undulating Makara-Naga arches showcase complete mythological episodes—such as Ravana shaking Mount Kailasa and Indra’s rain over Khandava forest.',
          km: 'ហោជាងរាងត្រីកោណលម្អដោយស៊ុមមករ និងនាគ ឆ្លាក់រឿងទេវកថាដូចជា ទសមុខអង្រួនភ្នំកៃលាស។',
        },
      },
      {
        id: 'anastylosis-restoration',
        xPercent: 72,
        yPercent: 64,
        category: 'entrance',
        title: { en: 'Pioneering Anastylosis Reconstruction', km: 'ការជួសជុលតាមវិធីសាស្ត្រអាណាស្ទីឡូស' },
        explanation: {
          en: 'Between 1931 and 1936, Henri Marchal applied the anastylosis method here for the first time in Cambodia—carefully reassembling fallen original stones onto stabilized masonry cores.',
          km: 'ជួសជុលដំបូងគេនៅកម្ពុជាក្នុងឆ្នាំ ១៩៣១–១៩៣៦ ដោយរៀបផ្គុំថ្មដើមឡើងវិញតាមទីតាំងពិត។',
        },
        glossaryTermId: 'anastylosis',
      },
    ],
    sourceIds: ['unesco-angkor', 'apsara-authority'],
  },
  'sambor-prei-kuk': {
    landmarkId: 'sambor-prei-kuk',
    title: {
      en: 'Architectural Anatomy of Sambor Prei Kuk',
      km: 'រចនាសម្ព័ន្ធស្ថាបត្យកម្មប្រាសាទសំបូរព្រៃគុក',
    },
    intro: {
      en: 'Discover the 7th-century pre-Angkorian brick engineering of Chenla’s capital, Ishanapura.',
      km: 'ស្វែងយល់ពីបច្ចេកទេសសំណង់ប្រាសាទឥដ្ឋសតវត្សទី៧ នៃរាជធានីឦសានបុរៈ។',
    },
    photoIndex: 0,
    hotspots: [
      {
        id: 'octagonal-brick',
        xPercent: 50,
        yPercent: 40,
        category: 'tower',
        title: { en: 'Pre-Angkorian Brick Masonry', km: 'បច្ចេកទេសតម្រៀបឥដ្ឋសម័យចេនឡា' },
        explanation: {
          en: 'Kiln-fired bricks were rubbed smooth and bonded with an organic resinous mortar so fine that joints remain nearly invisible fourteen centuries later.',
          km: 'ឥដ្ឋដុតត្រូវបានខាត់រលោង និងភ្ជាប់ដោយជ័រឈើធម្មជាតិដ៏រឹងមាំជាង ១,៤០០ ឆ្នាំ។',
        },
      },
      {
        id: 'flying-palace-medallion',
        xPercent: 34,
        yPercent: 58,
        category: 'carving',
        title: { en: '“Flying Palace” (Prasat) Reliefs', km: 'ចម្លាក់វិមានអាកាសលើជញ្ជាំងឥដ្ឋ' },
        explanation: {
          en: 'Outer brick walls feature carved miniature multi-tiered timber-style celestial palaces—providing priceless visual evidence of vanished 7th-century wooden architecture.',
          km: 'ចម្លាក់វិមានអាកាសលើជញ្ជាំងផ្តល់ភស្តុតាងសំខាន់អំពីរូបរាងស្ថាបត្យកម្មឈើសតវត្សទី៧។',
        },
      },
      {
        id: 'sandstone-colonettes',
        xPercent: 66,
        yPercent: 68,
        category: 'entrance',
        title: { en: 'Carved Sandstone Doorway & Lintel', km: 'ស៊ុមទ្វារ និងផ្តែរថ្មភក់' },
        explanation: {
          en: 'While walls were built in brick, structural lintels and round colonettes were sculpted in sandstone—establishing the decorative canon evolved across all later Angkorian styles.',
          km: 'ផ្តែរ និងសសរពេជ្រត្រូវបានឆ្លាក់ពីថ្មភក់ បង្កើតជាគំរូមូលដ្ឋានសម្រាប់រចនាបថអង្គរជំនាន់ក្រោយ។',
        },
      },
    ],
    sourceIds: ['unesco-sambor'],
  },
};
