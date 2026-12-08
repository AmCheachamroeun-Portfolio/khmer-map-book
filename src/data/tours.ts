import { EXPANSION_GUIDED_TOURS } from '@/data/tours-expansion';
import type { GuidedTour } from '@/schemas/experiences.schema';

const BASE_GUIDED_TOURS: GuidedTour[] = [
  {
    id: 'unesco-world-heritage-cambodia',
    title: {
      en: 'Cambodia’s Four UNESCO World Heritage Sites',
      km: 'បេតិកភណ្ឌពិភពលោក UNESCO ទាំងបួនរបស់កម្ពុជា',
    },
    description: {
      en: 'A geographic flyover linking all four of Cambodia’s inscribed UNESCO World Heritage properties across Kampong Thom, Siem Reap, and Preah Vihear.',
      km: 'ដំណើរហោះទស្សនាលើផែនទីតភ្ជាប់រមណីយដ្ឋានបេតិកភណ្ឌពិភពលោក UNESCO ទាំងបួនរបស់កម្ពុជា។',
    },
    theme: { en: 'World Heritage', km: 'បេតិកភណ្ឌពិភពលោក' },
    stops: [
      {
        landmarkId: 'sambor-prei-kuk',
        narration: {
          en: 'Stop 1: Inscribed in 2017 — 7th-century brick capital of Ishanapura (Chenla) along the Stung Sen River.',
          km: 'ចំណតទី១៖ ចុះបញ្ជីឆ្នាំ ២០១៧ — រាជធានីឦសានបុរៈសម័យចេនឡា ខេត្តកំពង់ធំ។',
        },
        zoom: 12.6,
        pitch: 48,
        bearing: 10,
      },
      {
        landmarkId: 'angkor-wat',
        narration: {
          en: 'Stop 2: Inscribed in 1992 — Angkor Wat and the monumental 400 sq km Angkor Archaeological Park.',
          km: 'ចំណតទី២៖ ចុះបញ្ជីឆ្នាំ ១៩៩២ — ប្រាសាទអង្គរវត្ត និងឧទ្យានបុរាណវិទ្យាអង្គរ។',
        },
        zoom: 13.8,
        pitch: 54,
        bearing: -18,
      },
      {
        landmarkId: 'koh-ker',
        narration: {
          en: 'Stop 3: Inscribed in 2023 — Jayavarman IV’s 10th-century seven-tiered sandstone pyramid capital.',
          km: 'ចំណតទី៣៖ ចុះបញ្ជីឆ្នាំ ២០២៣ — រាជធានីប្រាង្គ ៧ ជាន់កោះកេរ។',
        },
        zoom: 12.8,
        pitch: 52,
        bearing: 15,
      },
      {
        landmarkId: 'preah-vihear-temple',
        narration: {
          en: 'Stop 4: Inscribed in 2008 — Cliff-top Shiva sanctuary crowning the 525 m Dangrek escarpment.',
          km: 'ចំណតទី៤៖ ចុះបញ្ជីឆ្នាំ ២០០៨ — ប្រាសាទព្រះវិហារលើកំពូលភ្នំដងរែក។',
        },
        zoom: 13.0,
        pitch: 62,
        bearing: 20,
      },
    ],
    sourceIds: ['unesco-angkor', 'unesco-preah-vihear', 'unesco-sambor', 'unesco-koh-ker'],
  },
  {
    id: 'angkor-monumental-circuit',
    title: {
      en: 'Angkor Monumental Circuit',
      km: 'វង់ទស្សនាប្រាសាទធំៗនៅអង្គរ',
    },
    description: {
      en: 'An ordered architectural exploration from Roluos to Angkor Wat, Bayon, Ta Prohm, Preah Khan, and Banteay Srei.',
      km: 'ដំណើរស្វែងយល់ស្ថាបត្យកម្មតាមលំដាប់ពីរលួស អង្គរវត្ត បាយ័ន តាព្រហ្ម ព្រះខ័ន និងបន្ទាយស្រី។',
    },
    theme: { en: 'Ancient Temples', km: 'ប្រាសាទបុរាណ' },
    stops: [
      {
        landmarkId: 'bakong',
        narration: { en: '881 CE — First monumental sandstone temple-mountain at Roluos.', km: 'គ.ស. ៨៨១ — ប្រាសាទភ្នំថ្មភក់ដំបូងគេនៅរលួស។' },
        zoom: 13.4,
        pitch: 48,
        bearing: 0,
      },
      {
        landmarkId: 'angkor-wat',
        narration: { en: 'Early 12th c. — Suryavarman II’s supreme lotus-towered sanctuary.', km: 'ដើមសតវត្សទី១២ — កំពូលស្ថាបត្យកម្មអង្គរវត្ត។' },
        zoom: 14.0,
        pitch: 54,
        bearing: -15,
      },
      {
        landmarkId: 'bayon',
        narration: { en: 'Late 12th c. — Monumental stone face towers at the center of Angkor Thom.', km: 'ចុងសតវត្សទី១២ — ប្រាង្គមុខបួនកណ្តាលក្រុងអង្គរធំ។' },
        zoom: 14.2,
        pitch: 55,
        bearing: 20,
      },
      {
        landmarkId: 'ta-prohm',
        narration: { en: '1186 CE — Silk-cotton tree roots embracing Rajavihara’s galleries.', km: 'គ.ស. ១១៨៦ — ឫសដើមស្ពង់ឱបព័ទ្ធប្រាសាទតាព្រហ្ម។' },
        zoom: 14.2,
        pitch: 48,
        bearing: -10,
      },
      {
        landmarkId: 'neak-pean',
        narration: { en: 'Late 12th c. — Aquatic healing mandala island in the Jayatataka Baray.', km: 'ចុងសតវត្សទី១២ — ប្រាសាទកោះព្យាបាលជំងឺនាគព័ន្ធ។' },
        zoom: 14.0,
        pitch: 46,
        bearing: 12,
      },
      {
        landmarkId: 'banteay-srei',
        narration: { en: '967 CE — Pink-sandstone jewel of Khmer carving northeast of Angkor.', km: 'គ.ស. ៩៦៧ — ប្រាសាទថ្មភក់ផ្កាឈូកបន្ទាយស្រី។' },
        zoom: 13.8,
        pitch: 48,
        bearing: 0,
      },
    ],
    sourceIds: ['unesco-angkor', 'apsara-authority'],
  },
  {
    id: 'cambodia-mountains-highlands',
    title: {
      en: 'Highland Peaks & Waterfalls (3D Relief)',
      km: 'កំពូលភ្នំខ្ពង់រាប និងទឹកជ្រោះ (ទិដ្ឋភាព 3D)',
    },
    description: {
      en: 'Soar across Cambodia’s highest peaks, volcanic crater lakes, and jungle cascades in 3D terrain mode.',
      km: 'ហោះទស្សនាភ្នំខ្ពស់ៗ បឹងភ្នំភ្លើង និងទឹកជ្រោះធម្មជាតិទូទាំងប្រទេសក្នុងទម្រង់ 3D។',
    },
    theme: { en: '3D Terrain & Nature', km: 'សណ្ឋានដី 3D និងធម្មជាតិ' },
    stops: [
      {
        landmarkId: 'phnom-aural',
        narration: { en: 'Phnom Aural (1,813 m) — Highest summit in the Kingdom of Cambodia.', km: 'ភ្នំឱរ៉ាល់ (១,៨១៣ ម៉ែត្រ) — កំពូលភ្នំខ្ពស់ជាងគេនៅកម្ពុជា។' },
        zoom: 10.8,
        pitch: 64,
        bearing: -20,
      },
      {
        landmarkId: 'bokor-mountain',
        narration: { en: 'Bokor Mountain (1,081 m) — Cloud forest escarpment towering over Kampot.', km: 'ភ្នំបូកគោ (១,០៨១ ម៉ែត្រ) — ខ្ពង់រាបភ្នំអ័ព្ទខេត្តកំពត។' },
        zoom: 11.4,
        pitch: 62,
        bearing: -30,
      },
      {
        landmarkId: 'bou-sra-waterfall',
        narration: { en: 'Bou Sra Waterfall — Three-tiered basalt cascade in Mondulkiri’s highlands.', km: 'ទឹកជ្រោះប៊ូស្រា — ទឹកជ្រោះបីដំណាក់ដ៏ល្បីនៅមណ្ឌលគិរី។' },
        zoom: 11.8,
        pitch: 58,
        bearing: 28,
      },
      {
        landmarkId: 'yeak-laom-lake',
        narration: { en: 'Yeak Laom Crater Lake — 4,000-year-old volcanic emerald lake in Ratanakiri.', km: 'បឹងយក្សឡោម — បឹងមាត់ភ្នំភ្លើងអាយុកាល ៤,០០០ ឆ្នាំនៅរតនគិរី។' },
        zoom: 12.6,
        pitch: 54,
        bearing: -15,
      },
    ],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
  },
  {
    id: 'coastal-cambodia-tour',
    title: {
      en: 'Coastal Cambodia & Gulf Archipelago',
      km: 'ឆ្នេរសមុទ្រ និងប្រជុំកោះកម្ពុជា',
    },
    description: {
      en: 'Explore Cambodia’s 440 km Gulf of Thailand coastline from Kep’s islands to Kampot, Ream, Koh Rong, and Peam Krasaop mangroves.',
      km: 'ស្វែងយល់ពីឆ្នេរសមុទ្រកម្ពុជាពីកោះទន្សាយ កែប កំពត រាម កោះរ៉ុង និងព្រៃកោងកាងកោះកុង។',
    },
    theme: { en: 'Coast & Islands', km: 'ឆ្នេរ និងកោះ' },
    stops: [
      {
        landmarkId: 'kep-national-park',
        narration: { en: 'Kep National Park & coastal headland overlooking Rabbit Island.', km: 'ឧទ្យានជាតិកែប និងឆ្នេរសមុទ្រមើលឃើញកោះទន្សាយ។' },
        zoom: 12.2,
        pitch: 48,
        bearing: 10,
      },
      {
        landmarkId: 'ream-national-park',
        narration: { en: 'Ream National Park mangrove estuaries and coastal hills.', km: 'ព្រៃកោងកាង និងឆ្នេរឧទ្យានជាតិរាម។' },
        zoom: 11.6,
        pitch: 46,
        bearing: -15,
      },
      {
        landmarkId: 'koh-rong',
        narration: { en: 'Koh Rong Marine National Park — 23 white-sand beaches and coral reefs.', km: 'ឧទ្យានជាតិសមុទ្រកោះរ៉ុង មានឆ្នេរខ្សាច់ស និងផ្កាថ្ម។' },
        zoom: 11.8,
        pitch: 48,
        bearing: 18,
      },
      {
        landmarkId: 'peam-krasaop',
        narration: { en: 'Peam Krasaop — 23,750 hectares of intact coastal mangrove forest.', km: 'ដែនជម្រកសត្វព្រៃពាមក្រសោប — ព្រៃកោងកាងដ៏ធំនៅកោះកុង។' },
        zoom: 11.6,
        pitch: 50,
        bearing: 25,
      },
    ],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
  },
];

export const GUIDED_TOURS: GuidedTour[] = [...BASE_GUIDED_TOURS, ...EXPANSION_GUIDED_TOURS];
