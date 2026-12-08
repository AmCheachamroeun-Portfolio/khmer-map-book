import type { StoryMap } from '@/schemas/experiences.schema';

export const EXPANSION_STORY_MAPS: StoryMap[] = [
  {
    id: 'ancient-capitals-journey',
    title: {
      en: 'Ancient Capitals of Cambodia',
      km: 'ដំណើរឆ្លងកាត់រាជធានីបុរាណកម្ពុជា',
    },
    subtitle: {
      en: 'Two millennia of Khmer statecraft from Funan’s canals to the four-river confluence of Phnom Penh.',
      km: 'ប្រវត្តិរាជធានីខ្មែររយៈពេលពីរពាន់ឆ្នាំ ពីអង្គរបុរី សំបូរព្រៃគុក អង្គរ ឧត្តុង្គ ដល់ចតុមុខភ្នំពេញ។',
    },
    summary: {
      en: 'Trace how Cambodian royal seats shifted across hydrology, mountain plateaus, and trade corridors from Angkor Borei and Ishanapura to Hariharalaya, Koh Ker, Angkor Thom, Longvek, Oudong, and Phnom Penh.',
      km: 'តាមដានការផ្លាស់ប្តូរទីតាំងរាជធានីខ្មែរតាមភូមិសាស្ត្រទន្លេ និងខ្ពង់រាប ពីអង្គរបុរីដល់រាជធានីភ្នំពេញ។',
    },
    theme: { en: 'Historical Geography', km: 'ភូមិសាស្ត្រប្រវត្តិសាស្ត្រ' },
    estimatedMinutes: 7,
    coverLandmarkId: 'sambor-prei-kuk',
    chapters: [
      {
        id: 'cap-ch-1',
        title: { en: '1. Angkor Borei & Funan’s Canals', km: '១. អង្គរបុរី និងព្រែកជីកសម័យហ្វូណន' },
        body: {
          en: 'Long before Angkor, the walled city of Angkor Borei in Takeo anchored an extensive canal network linking inland agriculture to coastal maritime trade across the Gulf of Thailand and South China Sea.',
          km: 'មុនសម័យអង្គរជាច្រើនសតវត្ស ទីក្រុងអង្គរបុរីក្នុងខេត្តតាកែវបានតភ្ជាប់ប្រព័ន្ធព្រែកជីកពាណិជ្ជកម្មទៅសមុទ្រ និងបន្សល់ទុកសិលាចារឹកខ្មែរចាស់ជាងគេ (គ.ស. ៦១១)។',
        },
        camera: { center: [104.977, 10.992], zoom: 11.2, pitch: 40, bearing: 0 },
        enable3D: false,
        highlightProvinceId: 'takeo',
        photoLandmarkId: 'phnom-da',
      },
      {
        id: 'cap-ch-2',
        title: { en: '2. Ishanapura — Brick Capital of Chenla', km: '២. ឦសានបុរៈ — រាជធានីឥដ្ឋសម័យចេនឡា' },
        body: {
          en: 'In the early 7th century, King Ishanavarman I moved the political center inland along the Stung Sen River, raising over a hundred brick temples at Sambor Prei Kuk — including Cambodia’s iconic octagonal shrines.',
          km: 'ដើមសតវត្សទី៧ ព្រះបាទឦសានវរ្ម័នទី១ បានស្ថាបនារាជធានីឦសានបុរៈ (សំបូរព្រៃគុក) តាមដងស្ទឹងសែន ខេត្តកំពង់ធំ។',
        },
        camera: { center: [105.043, 12.868], zoom: 12.2, pitch: 48, bearing: 15 },
        enable3D: true,
        highlightLandmarkId: 'sambor-prei-kuk',
        photoLandmarkId: 'sambor-prei-kuk',
      },
      {
        id: 'cap-ch-3',
        title: { en: '3. Koh Ker — The 10th-Century Pyramid Capital', km: '៣. កោះកេរ — រាជធានីប្រាង្គ ៧ ជាន់' },
        body: {
          en: 'Between 928 and 944 CE, Jayavarman IV shifted the imperial court northeast to Koh Ker (Lingapura), constructing the 36-meter seven-tiered pyramid of Prasat Thom and monumental dynamic sculptures.',
          km: 'ចន្លោះឆ្នាំ ៩២៨–៩៤៤ ព្រះបាទជ័យវរ្ម័នទី៤ បានកសាងរាជធានីកោះកេរ និងប្រាសាទធំរាងពីរ៉ាមីត ៧ ជាន់ដ៏អស្ចារ្យ។',
        },
        camera: { center: [104.537, 13.783], zoom: 12.0, pitch: 52, bearing: -15 },
        enable3D: true,
        highlightLandmarkId: 'koh-ker',
        photoLandmarkId: 'koh-ker',
      },
      {
        id: 'cap-ch-4',
        title: { en: '4. Angkor Thom — The Great Walled Metropolis', km: '៤. អង្គរធំ — មហានគរកំពែងថ្ម' },
        body: {
          en: 'Centered on the enigmatic stone faces of Bayon, Angkor Thom unified hydraulic reservoirs, urban grids, and Buddhist monasteries into the largest pre-industrial capital on Earth.',
          km: 'មានប្រាសាទបាយ័ននៅចំកណ្ដាល អង្គរធំបានបង្រួបបង្រួមប្រព័ន្ធធារាសាស្ត្រ និងទីក្រុងបុរាណដ៏ធំជាងគេក្នុងសម័យនោះ។',
        },
        camera: { center: [103.859, 13.441], zoom: 12.8, pitch: 54, bearing: 20 },
        enable3D: true,
        highlightLandmarkId: 'bayon',
        photoLandmarkId: 'bayon',
      },
      {
        id: 'cap-ch-5',
        title: { en: '5. Oudong & Chaktomuk (Phnom Penh)', km: '៥. ឧត្តុង្គ និងចតុមុខ (រាជធានីភ្នំពេញ)' },
        body: {
          en: 'Post-Angkorian kings pivoted toward maritime and Mekong river trade at Longvek, Oudong (1618–1866), and permanently at Phnom Penh’s four-river Chaktomuk junction from 1866 onward.',
          km: 'សម័យក្រោយអង្គរ រាជធានីបានផ្លាស់មកលង្វែក ឧត្តុង្គ (១៦១៨–១៨៦៦) និងមករាជធានីភ្នំពេញនៅចំណុចប្រសព្វទន្លេចតុមុខជាអចិន្ត្រៃយ៍ក្នុងឆ្នាំ ១៨៦៦។',
        },
        camera: { center: [104.931, 11.563], zoom: 12.2, pitch: 45, bearing: -10 },
        enable3D: false,
        highlightLandmarkId: 'royal-palace',
        photoLandmarkId: 'royal-palace',
      },
    ],
    sourceIds: ['unesco-angkor', 'unesco-sambor', 'unesco-koh-ker', 'efeo-khmer-history'],
  },
  {
    id: 'jayavarman-vii-legacy',
    title: {
      en: 'The Vision of Jayavarman VII',
      km: 'មរតកស្ថាបត្យកម្ម និងមេត្តាករុណា ព្រះបាទជ័យវរ្ម័នទី៧',
    },
    subtitle: {
      en: 'Mahayana Buddhism, monumental face towers, and 102 public hospitals across the Khmer Empire.',
      km: 'ព្រះពុទ្ធសាសនាមហាយាន កំពូលមុខបួនបាយ័ន និងអរោគ្យសាលា ១០២ ទូទាំងអាណាចក្រ។',
    },
    summary: {
      en: 'Follow the extraordinary late-12th-century architectural program of Jayavarman VII from Angkor Thom, Ta Prohm, and Preah Khan to the provincial sanctuaries of Banteay Chhmar and Wat Nokor.',
      km: 'តាមដានស្នាដៃស្ថាបត្យកម្មដ៏មហិមានៃរាជ្យព្រះបាទជ័យវរ្ម័នទី៧ ពីអង្គរធំ តាព្រហ្ម ព្រះខ័ន ដល់បន្ទាយឆ្មារ និងវត្តនគរ។',
    },
    theme: { en: 'History & Architecture', km: 'ប្រវត្តិសាស្ត្រ និងស្ថាបត្យកម្ម' },
    estimatedMinutes: 6,
    coverLandmarkId: 'bayon',
    chapters: [
      {
        id: 'jv7-ch-1',
        title: { en: '1. Bayon & the Gates of Angkor Thom', km: '១. ប្រាសាទបាយ័ន និងក្លោងទ្វារអង្គរធំ' },
        body: {
          en: 'Ascending the throne in 1181 CE after repelling foreign invasion, Jayavarman VII raised the fortified city of Angkor Thom with 54 face-towers at Bayon watching compass-wise in quiet compassion.',
          km: 'ឡើងសោយរាជ្យឆ្នាំ ១១៨១ ព្រះបាទជ័យវរ្ម័នទី៧ បានស្ថាបនាក្រុងអង្គរធំ និងប្រាសាទបាយ័នដែលមានកំពូលមុខបួនញញឹមប្រកបដោយមេត្តាធម៌។',
        },
        camera: { center: [103.8588, 13.4412], zoom: 13.8, pitch: 55, bearing: 20 },
        enable3D: true,
        highlightLandmarkId: 'bayon',
        photoLandmarkId: 'bayon',
      },
      {
        id: 'jv7-ch-2',
        title: { en: '2. Ta Prohm & Preah Khan — Royal Monasteries', km: '២. តាព្រហ្ម និងព្រះខ័ន — មហាវិទ្យាល័យពុទ្ធសាសនា' },
        body: {
          en: 'Dedicated to the king’s mother (Ta Prohm, 1186) and father (Preah Khan, 1191), these vast monastic universities housed thousands of teachers, dancers, and scholars while supporting public hospitals.',
          km: 'ឧទ្ទិសដល់ព្រះមាតា (តាព្រហ្ម ១១៨៦) និងព្រះបិតា (ព្រះខ័ន ១១៩១) ប្រាសាទទាំងពីរជាមជ្ឈមណ្ឌលសិក្សា និងព្យាបាលជំងឺដ៏ធំ។',
        },
        camera: { center: [103.8891, 13.4348], zoom: 13.5, pitch: 50, bearing: -18 },
        enable3D: true,
        highlightLandmarkId: 'ta-prohm',
        photoLandmarkId: 'ta-prohm',
      },
      {
        id: 'jv7-ch-3',
        title: { en: '3. Banteay Chhmar — The Northwestern Bastion', km: '៣. បន្ទាយឆ្មារ — មហាប្រាសាទភាគពាយ័ព្យ' },
        body: {
          en: 'In modern Banteay Meanchey, Jayavarman VII built Banteay Chhmar to honor his son and warriors, featuring extraordinary multi-armed Avalokiteshvara bas-reliefs.',
          km: 'នៅខេត្តបន្ទាយមានជ័យ ព្រះបាទជ័យវរ្ម័នទី៧ បានកសាងប្រាសាទបន្ទាយឆ្មារដែលល្បីល្បាញដោយចម្លាក់ព្រះលោកេស្វរៈ។',
        },
        camera: { center: [103.099, 14.071], zoom: 12.6, pitch: 48, bearing: 10 },
        enable3D: true,
        highlightLandmarkId: 'banteay-chhmar',
        photoLandmarkId: 'banteay-chhmar',
      },
      {
        id: 'jv7-ch-4',
        title: { en: '4. Royal Highways, Spean Praptos & Wat Nokor', km: '៤. ផ្លូវហ្លួង ស្ពានប្រាប់ទិស និងវត្តនគរ' },
        body: {
          en: 'Stone bridges like Spean Praptos and eastern sanctuaries such as Wat Nokor in Kampong Cham knitted distant provinces into a unified imperial road network.',
          km: 'ស្ពានថ្មបាយក្រៀមដូចជាស្ពានប្រាប់ទិស និងប្រាសាទវត្តនគរនៅកំពង់ចាម បានតភ្ជាប់ខេត្តនានាចូលក្នុងបណ្ដាញផ្លូវហ្លួងតែមួយ។',
        },
        camera: { center: [105.442, 11.999], zoom: 12.2, pitch: 42, bearing: 0 },
        enable3D: false,
        highlightLandmarkId: 'wat-nokor',
        photoLandmarkId: 'wat-nokor',
      },
    ],
    sourceIds: ['unesco-angkor', 'apsara-authority', 'efeo-khmer-history'],
  },
  {
    id: 'tonle-sap-reversing-river',
    title: {
      en: 'Understanding Tonle Sap: The Reversing River',
      km: 'បឹងទន្លេសាប៖ បាតុភូតទឹកហូរច្រាសដ៏អស្ចារ្យ',
    },
    subtitle: {
      en: 'How Cambodia’s seasonal flood pulse feeds Southeast Asia’s greatest freshwater lake.',
      km: 'ចង្វាក់ទឹកជំនន់ប្រចាំឆ្នាំដែលទ្រទ្រង់ជីវចម្រុះ និងជីវភាពប្រជាជនកម្ពុជា។',
    },
    summary: {
      en: 'Explore the Chaktomuk four-river junction, the reversing Tonle Sap River, the Prek Toal waterbird reserve, and stilt-house communities adapted to a 10-meter seasonal water cycle.',
      km: 'ស្វែងយល់ពីចំណុចប្រសព្វចតុមុខ ទន្លេសាប តំបន់សត្វស្លាបព្រែកទាល់ និងសហគមន៍បណ្តែតទឹកជុំវិញបឹងទន្លេសាប។',
    },
    theme: { en: 'Hydrology & Ecology', km: 'ជលសាស្ត្រ និងបរិស្ថាន' },
    estimatedMinutes: 5,
    coverLandmarkId: 'tonle-sap',
    chapters: [
      {
        id: 'ts-ch-1',
        title: { en: '1. Chaktomuk — The Hydraulic Hinge', km: '១. ចតុមុខ — ចំណុចប្រសព្វទន្លេបួនមុខ' },
        body: {
          en: 'At Phnom Penh, monsoon meltwater and rain surging down the Mekong rises faster than the southern delta can drain, reversing the Tonle Sap River northward each May–October.',
          km: 'នៅចំណុចចតុមុខភ្នំពេញ ទឹកទន្លេមេគង្គឡើងខ្ពស់នៅរដូវវស្សា រុញទឹកឱ្យហូរច្រាសឡើងតាមទន្លេសាបចូលទៅបឹងទន្លេសាប។',
        },
        camera: { center: [104.94, 11.56], zoom: 10.6, pitch: 38, bearing: -10 },
        enable3D: false,
        highlightProvinceId: 'phnom-penh',
        photoProvinceId: 'phnom-penh',
      },
      {
        id: 'ts-ch-2',
        title: { en: '2. Fourfold Seasonal Expansion', km: '២. ការរីកមាឌផ្ទៃបឹងជាងបួនដង' },
        body: {
          en: 'Swelling from roughly 2,700 km² in the dry season to 12,000–16,000 km² at peak flood, Tonle Sap submerges surrounding flooded forests that serve as vital fish nurseries.',
          km: 'ផ្ទៃបឹងរីកពីប្រហែល ២,៧០០ គ.ម² នៅរដូវប្រាំង ដល់ ១២,០០០–១៦,០០០ គ.ម² នៅរដូវវស្សា ជន់លិចព្រៃលិចទឹកដែលជាកន្លែងត្រីពងកូន។',
        },
        camera: { center: [104.08, 12.88], zoom: 8.6, pitch: 42, bearing: 0 },
        enable3D: false,
        highlightLandmarkId: 'tonle-sap',
        photoLandmarkId: 'tonle-sap',
      },
      {
        id: 'ts-ch-3',
        title: { en: '3. Prek Toal Core Biosphere Reserve', km: '៣. តំបន់ស្នូលជីវមណ្ឌលព្រែកទាល់' },
        body: {
          en: 'At the northwestern edge of the lake in Battambang, Prek Toal protects Southeast Asia’s most important breeding colonies of pelicans, storks, and darters.',
          km: 'នៅជ្រុងពាយ័ព្យបឹងទន្លេសាបក្នុងខេត្តបាត់ដំបង ព្រែកទាល់គឺជាជម្រកពងកូនសត្វស្លាបទឹកដ៏សំខាន់បំផុតនៅអាស៊ីអាគ្នេយ៍។',
        },
        camera: { center: [103.66, 13.24], zoom: 11.4, pitch: 44, bearing: 15 },
        enable3D: false,
        highlightLandmarkId: 'prek-toal',
        photoLandmarkId: 'prek-toal',
      },
    ],
    sourceIds: ['mrc-mekong', 'moe-cambodia', 'odc-cambodia'],
  },
  {
    id: 'mekong-corridor-cambodia',
    title: {
      en: 'Following Cambodia’s Mekong Corridor',
      km: 'តាមដងទន្លេមេគង្គក្នុងទឹកដីកម្ពុជា',
    },
    subtitle: {
      en: '486 kilometers of rapids, Ramsar islands, Irrawaddy dolphin pools, and alluvial plains.',
      km: 'ប្រវែង ៤៨៦ គីឡូម៉ែត្រនៃទឹកជ្រោះ តំបន់ដីសើមរ៉ាមសារ អន្លង់ផ្សោត និងវាលទំនាបមានជីជាតិ។',
    },
    summary: {
      en: 'Journey southward along the Mekong from the cascading Preah Nimith falls in Stung Treng through Kratie’s dolphin sanctuaries to Kampong Cham and Phnom Penh.',
      km: 'ធ្វើដំណើរតាមដងទន្លេមេគង្គពីទឹកធ្លាក់សុភ័ក្ត្រមិត្តខេត្តស្ទឹងត្រែង កាត់អន្លង់ផ្សោតកាំពីខេត្តក្រចេះ ដល់កំពង់ចាម និងភ្នំពេញ។',
    },
    theme: { en: 'Rivers & Landscapes', km: 'ទន្លេ និងទេសភាព' },
    estimatedMinutes: 5,
    coverLandmarkId: 'kampi-mekong-dolphins',
    chapters: [
      {
        id: 'mk-ch-1',
        title: { en: '1. Preah Nimith & Stung Treng Ramsar Wetlands', km: '១. ទឹកធ្លាក់ព្រះនិមិត្ត និងតំបន់រ៉ាមសារស្ទឹងត្រែង' },
        body: {
          en: 'Crossing from Laos over dramatic basalt cataracts, the Mekong braids into hundreds of seasonally submerged islands protected as Cambodia’s flagship riverine Ramsar wetland.',
          km: 'ហូរចូលពីប្រទេសឡាវតាមទឹកធ្លាក់ដ៏ស្រស់ស្អាត ទន្លេមេគង្គបង្កើតជាកោះ និងព្រៃលិចទឹករ៉ាមសារដ៏សម្បូរជីវចម្រុះនៅស្ទឹងត្រែង។',
        },
        camera: { center: [105.95, 13.86], zoom: 10.4, pitch: 48, bearing: 10 },
        enable3D: true,
        highlightLandmarkId: 'preah-nimith-waterfall',
        photoLandmarkId: 'preah-nimith-waterfall',
      },
      {
        id: 'mk-ch-2',
        title: { en: '2. Kampi Pool & Mekong Irrawaddy Dolphins', km: '២. អន្លង់កាំពី និងសត្វផ្សោតទន្លេមេគង្គ' },
        body: {
          en: 'North of Kratie town, deep dry-season river pools at Kampi shelter Cambodia’s iconic freshwater Irrawaddy dolphins alongside tranquil Koh Trong island.',
          km: 'ភាគខាងជើងក្រុងក្រចេះ អន្លង់ទឹកជ្រៅកាំពីគឺជាជម្រកដ៏សំខាន់បំផុតនៃសត្វផ្សោតទន្លេមេគង្គដ៏កម្រ។',
        },
        camera: { center: [106.017, 12.605], zoom: 11.8, pitch: 44, bearing: -12 },
        enable3D: false,
        highlightLandmarkId: 'kampi-mekong-dolphins',
        photoLandmarkId: 'kampi-mekong-dolphins',
      },
      {
        id: 'mk-ch-3',
        title: { en: '3. Kampong Cham & Silk Islands', km: '៣. កំពង់ចាម និងកោះសូត្រតាមដងទន្លេ' },
        body: {
          en: 'Broadening across central Cambodia, the Mekong nourishes riverine islands such as Koh Pen and Koh Dach, celebrated for silk weaving and fertile silt agriculture.',
          km: 'ហូរដល់កំពង់ចាម និងកណ្ដាល ទន្លេមេគង្គផ្តល់ជីជាតិដល់កោះប៉ែន និងកោះដាច់ដែលល្បីដោយសិប្បកម្មតម្បាញសូត្រ។',
        },
        camera: { center: [105.47, 12.00], zoom: 11.4, pitch: 40, bearing: 0 },
        enable3D: false,
        highlightLandmarkId: 'koh-pen-bridge',
        photoLandmarkId: 'koh-pen-bridge',
      },
    ],
    sourceIds: ['mrc-mekong', 'moe-cambodia', 'odc-cambodia'],
  },
];
