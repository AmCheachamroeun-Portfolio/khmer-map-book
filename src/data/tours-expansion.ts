import type { GuidedTour } from '@/schemas/experiences.schema';

export const EXPANSION_GUIDED_TOURS: GuidedTour[] = [
  {
    id: 'tour-five-unesco-sites',
    title: {
      en: 'Cambodia’s Five UNESCO World Heritage Sites',
      km: 'បេតិកភណ្ឌពិភពលោក UNESCO ទាំងប្រាំរបស់កម្ពុជា',
    },
    description: {
      en: 'Geographic fly-over connecting Angkor (1992), Preah Vihear (2008), Sambor Prei Kuk (2017), Koh Ker (2023), and Cambodian Memorial Sites (2025).',
      km: 'ដំណើរទស្សនាលើផែនទី 3D តភ្ជាប់អង្គរ (១៩៩២) ព្រះវិហារ (២០០៨) សំបូរព្រៃគុក (២០១៧) កោះកេរ (២០២៣) និងទីតាំងចងចាំប្រវត្តិសាស្ត្រ (២០២៥)។',
    },
    theme: { en: 'UNESCO Heritage', km: 'បេតិកភណ្ឌពិភពលោក' },
    stops: [
      {
        landmarkId: 'angkor-wat',
        narration: {
          en: 'Inscribed in 1992 (Ref. 668), the Angkor Archaeological Park spans over 400 km² in Siem Reap Province.',
          km: 'ចុះបញ្ជីឆ្នាំ ១៩៩២ ឧទ្យានបុរាណវិទ្យាអង្គរគ្របដណ្តប់លើផ្ទៃដីជាង ៤០០ គ.ម² នៅខេត្តសៀមរាប។',
        },
        zoom: 13.0,
        pitch: 55,
        bearing: 15,
      },
      {
        landmarkId: 'preah-vihear-temple',
        narration: {
          en: 'Inscribed in 2008 (Ref. 1224), Preah Vihear crowns a dramatic 525-meter sandstone cliff of the Dângrêk Mountains.',
          km: 'ចុះបញ្ជីឆ្នាំ ២០០៨ ប្រាសាទព្រះវិហារឈរលើជ្រោះថ្មភក់ដ៏ចោតនៃជួរភ្នំដងរែក។',
        },
        zoom: 12.6,
        pitch: 62,
        bearing: -20,
      },
      {
        landmarkId: 'sambor-prei-kuk',
        narration: {
          en: 'Inscribed in 2017 (Ref. 1532), Sambor Prei Kuk preserves the 7th-century brick capital of Ishanapura in Kampong Thom.',
          km: 'ចុះបញ្ជីឆ្នាំ ២០១៧ ប្រាសាទសំបូរព្រៃគុករក្សាទុកអតីតរាជធានីឦសានបុរៈសតវត្សទី៧។',
        },
        zoom: 12.4,
        pitch: 48,
        bearing: 10,
      },
      {
        landmarkId: 'koh-ker',
        narration: {
          en: 'Inscribed in 2023 (Ref. 1667), Koh Ker showcases Jayavarman IV’s seven-tiered pyramid of Prasat Thom.',
          km: 'ចុះបញ្ជីឆ្នាំ ២០២៣ រមណីយដ្ឋានកោះកេរបង្ហាញពីប្រាសាទប្រាង្គ ៧ ជាន់ដ៏អស្ចារ្យ។',
        },
        zoom: 12.4,
        pitch: 52,
        bearing: -10,
      },
      {
        landmarkId: 'tuol-sleng-museum',
        narration: {
          en: 'Inscribed on 11 July 2025, Cambodian Memorial Sites honor historical memory, peace education, and national resilience.',
          km: 'ចុះបញ្ជីថ្ងៃទី ១១ កក្កដា ២០២៥ ទីតាំងចងចាំប្រវត្តិសាស្ត្រកម្ពុជាជាទីកន្លែងអប់រំ ផ្សះផ្សា និងសន្តិភាព។',
        },
        zoom: 13.2,
        pitch: 42,
        bearing: 0,
      },
    ],
    sourceIds: ['unesco-angkor', 'unesco-preah-vihear', 'unesco-sambor', 'unesco-koh-ker'],
  },
  {
    id: 'tour-ancient-capitals',
    title: {
      en: 'Chronological Tour of Ancient Capitals',
      km: 'ដំណើរតាមលំដាប់កាលបរិច្ឆេទនៃរាជធានីបុរាណ',
    },
    description: {
      en: 'Fly chronologically across Cambodia’s historic seats of power from Funan to modern Phnom Penh.',
      km: 'ហោះទស្សនាទីតាំងរាជធានីប្រវត្តិសាស្ត្រខ្មែរតាមលំដាប់កាលបរិច្ឆេទពីសម័យហ្វូណនដល់ភ្នំពេញ។',
    },
    theme: { en: 'Historical Capitals', km: 'រាជធានីបុរាណ' },
    stops: [
      {
        landmarkId: 'angkor-borei',
        narration: {
          en: 'Angkor Borei (Takeo): Early Funan canal city and site of the 611 CE Old Khmer inscription.',
          km: 'អង្គរបុរី (តាកែវ)៖ មជ្ឈមណ្ឌលសម័យហ្វូណន និងសិលាចារឹកខ្មែរឆ្នាំ ៦១១។',
        },
        zoom: 11.5,
        pitch: 40,
        bearing: 0,
      },
      {
        landmarkId: 'sambor-prei-kuk',
        narration: {
          en: 'Ishanapura / Sambor Prei Kuk (Kampong Thom): 7th-century Chenla capital.',
          km: 'ឦសានបុរៈ / សំបូរព្រៃគុក (កំពង់ធំ)៖ រាជធានីសម័យចេនឡាសតវត្សទី៧។',
        },
        zoom: 12.2,
        pitch: 48,
        bearing: 15,
      },
      {
        landmarkId: 'bakong',
        narration: {
          en: 'Hariharalaya / Roluos (Siem Reap): First lowland Angkorian capital under Jayavarman II and Indravarman I.',
          km: 'ហរិហរាល័យ / រលួស (សៀមរាប)៖ រាជធានីវាលទំនាបអង្គរដំបូងគេ។',
        },
        zoom: 12.8,
        pitch: 50,
        bearing: -10,
      },
      {
        landmarkId: 'bayon',
        narration: {
          en: 'Angkor Thom (Siem Reap): Walled late-12th-century imperial metropolis centered on Bayon.',
          km: 'អង្គរធំ (សៀមរាប)៖ មហានគរកំពែងថ្មសតវត្សទី១២។',
        },
        zoom: 13.0,
        pitch: 55,
        bearing: 20,
      },
      {
        landmarkId: 'oudong',
        narration: {
          en: 'Oudong (Kandal): Royal capital from 1618 to 1866 crowned by hilltop royal stupas.',
          km: 'ឧត្តុង្គ (កណ្ដាល)៖ រាជធានីកម្ពុជាពីឆ្នាំ ១៦១៨ ដល់ ១៨៦៦។',
        },
        zoom: 12.4,
        pitch: 52,
        bearing: -15,
      },
      {
        landmarkId: 'royal-palace',
        narration: {
          en: 'Phnom Penh (Chaktomuk): Permanent modern capital at the four-river confluence since 1866.',
          km: 'រាជធានីភ្នំពេញ (ចតុមុខ)៖ រាជធានីអចិន្ត្រៃយ៍តាំងពីឆ្នាំ ១៨៦៦។',
        },
        zoom: 12.8,
        pitch: 45,
        bearing: 0,
      },
    ],
    sourceIds: ['efeo-khmer-history', 'unesco-angkor', 'unesco-sambor'],
  },
  {
    id: 'tour-highlands-and-peaks',
    title: {
      en: 'Cambodia’s Mountain Ranges & Highlands',
      km: 'ជួរភ្នំ និងខ្ពង់រាបដ៏ខ្ពស់នៃកម្ពុជា',
    },
    description: {
      en: '3D terrain tour over Phnom Aural (1,813 m), Bokor plateau, Phnom Kulen, Mondulkiri, and Virachey National Park.',
      km: 'ទស្សនាសណ្ឋានដី 3D លើភ្នំឱរ៉ាល់ (១,៨១៣ ម៉ែត្រ) ភ្នំបូកគោ ភ្នំគូលែន មណ្ឌលគិរី និងឧទ្យានជាតិវីរជ័យ។',
    },
    theme: { en: '3D Mountain Terrain', km: 'សណ្ឋានដីភ្នំ 3D' },
    stops: [
      {
        landmarkId: 'phnom-aural',
        narration: {
          en: 'Phnom Aural (1,813 m) in Kampong Speu — Cambodia’s highest peak in the eastern Cardamom range.',
          km: 'ភ្នំឱរ៉ាល់ (១,៨១៣ ម៉ែត្រ) ខេត្តកំពង់ស្ពឺ — កំពូលភ្នំខ្ពស់ជាងគេនៅកម្ពុជា។',
        },
        zoom: 10.6,
        pitch: 64,
        bearing: 30,
      },
      {
        landmarkId: 'bokor-mountain',
        narration: {
          en: 'Preah Monivong Bokor National Park (1,081 m) rising steeply above the Gulf of Thailand coast.',
          km: 'ឧទ្យានជាតិព្រះមុនីវង្សបូកគោ (១,០៨១ ម៉ែត្រ) លើជួរភ្នំដំរី។',
        },
        zoom: 11.0,
        pitch: 62,
        bearing: -25,
      },
      {
        landmarkId: 'phnom-kulen',
        narration: {
          en: 'Phnom Kulen Plateau (487 m), sacred sandstone massif and birthplace of the Angkorian Empire.',
          km: 'ខ្ពង់រាបភ្នំគូលែន (៤៨៧ ម៉ែត្រ) — ភ្នំពិសិដ្ឋប្រភពទឹក និងថ្មភក់អង្គរ។',
        },
        zoom: 11.4,
        pitch: 58,
        bearing: 18,
      },
      {
        landmarkId: 'virachey-national-park',
        narration: {
          en: 'Virachey National Park (3,325 km²), remote mountainous ASEAN Heritage Park of northeastern Cambodia.',
          km: 'ឧទ្យានជាតិវីរជ័យ (៣,៣២៥ គ.ម²) — ឧទ្យានជាតិបេតិកភណ្ឌអាស៊ានភាគឦសាន។',
        },
        zoom: 9.8,
        pitch: 60,
        bearing: -20,
      },
    ],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
  },
  {
    id: 'tour-mekong-waterways',
    title: {
      en: 'Mekong & Tonle Sap Waterways Discovery',
      km: 'ដំណើរស្វែងយល់ដងទន្លេមេគង្គ និងបឹងទន្លេសាប',
    },
    description: {
      en: 'Trace Cambodia’s living waters from northern Mekong waterfalls and dolphin pools to Tonle Sap rookeries.',
      km: 'តាមដានផ្លូវទឹកកម្ពុជាពីទឹកធ្លាក់ស្ទឹងត្រែង អន្លង់ផ្សោតក្រចេះ ដល់បឹងទន្លេសាប និងព្រែកទាល់។',
    },
    theme: { en: 'Hydrology & Nature', km: 'ជលសាស្ត្រ និងធម្មជាតិ' },
    stops: [
      {
        landmarkId: 'preah-nimith-waterfall',
        narration: {
          en: 'Preah Nimith / Sopheakmit cascades where the Mekong enters northern Stung Treng Province.',
          km: 'ទឹកធ្លាក់សុភ័ក្ត្រមិត្ត (ព្រះនិមិត្ត) នៅច្រកទន្លេមេគង្គខេត្តស្ទឹងត្រែង។',
        },
        zoom: 11.2,
        pitch: 50,
        bearing: 10,
      },
      {
        landmarkId: 'kampi-mekong-dolphins',
        narration: {
          en: 'Kampi conservation pool in Kratie, key dry-season refuge for critically endangered Mekong Irrawaddy dolphins.',
          km: 'អន្លង់អភិរក្សផ្សោតកាំពី ខេត្តក្រចេះ ជម្រកសំខាន់នៃផ្សោតអ៊ីរ៉ាវ៉ាឌី។',
        },
        zoom: 12.0,
        pitch: 45,
        bearing: -10,
      },
      {
        landmarkId: 'tonle-sap',
        narration: {
          en: 'Tonle Sap Lake — Southeast Asia’s largest freshwater lake expanding fourfold each monsoon.',
          km: 'បឹងទន្លេសាប — បឹងទឹកសាបធំជាងគេនៅអាស៊ីអាគ្នេយ៍។',
        },
        zoom: 9.0,
        pitch: 42,
        bearing: 0,
      },
      {
        landmarkId: 'prek-toal',
        narration: {
          en: 'Prek Toal Core Biosphere Reserve, critical breeding sanctuary for rare large waterbirds.',
          km: 'តំបន់ស្នូលព្រែកទាល់ ជាទីកន្លែងពងកូនសត្វស្លាបទឹកកម្រដ៏សំខាន់បំផុត។',
        },
        zoom: 11.6,
        pitch: 46,
        bearing: 15,
      },
    ],
    sourceIds: ['mrc-mekong', 'moe-cambodia'],
  },
];
