import geoMetaRaw from '@/data/generated/province-geo-meta.json';
import type { ProvinceProfile } from '@/schemas/atlas.schema';

type GeoMetaMap = Record<
  string,
  { provinceId: string; centroid: [number, number]; bbox: [number, number, number, number]; districtCount: number }
>;

const geoMeta = geoMetaRaw as unknown as GeoMetaMap;

function g(id: string) {
  const m = geoMeta[id];
  return {
    coordinates: m.centroid,
    bbox: m.bbox,
    districtCount: m.districtCount,
  };
}

export const PROVINCES_PART_2: ProvinceProfile[] = [
  {
    id: 'pailin',
    name: { en: 'Pailin', km: 'ប៉ៃលិន' },
    isoCode: 'KH-24',
    capital: { en: 'Pailin', km: 'ប៉ៃលិន' },
    region: 'tonle-sap',
    isCapitalMunicipality: false,
    ...g('pailin'),
    areaKm2: 803,
    population: { total: 79445, year: 2024, sourceType: 'official-survey', census2019: 75112 },
    populationDensity: 98.9,
    overview: {
      en: 'Tucked into the northern foothills of the Cardamom Mountains along the western border, Pailin is historically renowned for sapphires and rubies, the Shan-influenced hilltop pagoda of Wat Phnom Yat, and lush Pailin longan orchards.',
      km: 'ស្ថិតនៅជើងភ្នំក្រវាញភាគខាងលិចជាប់ព្រំដែនថៃ ខេត្តប៉ៃលិនល្បីល្បាញដោយត្បូងកណ្តៀង និងត្បូងទទឹម វត្តភ្នំយ៉ាត និងដំណាំមៀនប៉ៃលិនដ៏ឆ្ងាញ់។',
    },
    geography: {
      terrain: {
        en: 'Hilly western valley framed by wooded northern Cardamom ridges and mineral-bearing alluvial streams.',
        km: 'ជ្រលងភ្នំភាគខាងលិចហ៊ុមព័ទ្ធដោយជួរភ្នំក្រវាញ និងអូរទឹកភ្នំ។',
      },
      mountains: ['Phnom Yat', 'Phnom Khieu (Blue Mountain)', 'Northern Cardamom foothills'],
      rivers: ['Stung Pailin'],
      lakes: ['O’Tavau mountain waterfall pools'],
      climate: {
        en: 'Pleasant foothill tropical climate ideal for longan, mango, and durian orchards.',
        km: 'អាកាសធាតុជើងភ្នំអំណោយផលខ្លាំងដល់ដំណាំមៀនប៉ៃលិន និងផ្លែឈើ។',
      },
      naturalResources: {
        en: 'Historic ruby and sapphire deposits, fertile foothill orchard soils.',
        km: 'ធនធានត្បូងធម្មជាតិ និងដីជើងភ្នំមានជីជាតិ។',
      },
      neighbors: ['battambang'],
    },
    historyAndCulture: {
      summary: {
        en: 'Settled in the late 19th century by Kola (Shan) gem-mining communities alongside Khmer farmers, Pailin retains distinct pagoda architecture at Wat Phnom Yat and the famous Pailin peacock dance (Robam Kngork Pailin).',
        km: 'មានប្រវត្តិផ្សារភ្ជាប់នឹងសហគមន៍កូឡានិងខ្មែររុករកត្បូង ដោយបន្សល់ទុកនូវស្ថាបត្យកម្មវត្តភ្នំយ៉ាត និងរបាំក្ងោកប៉ៃលិនដ៏ល្បី។',
      },
      culturalIdentity: {
        en: 'Home of the celebrated Pailin Peacock Dance, gem heritage, and sweet Pailin longan fruit.',
        km: 'ល្បីល្បាញដោយរបាំក្ងោកប៉ៃលិន វប្បធម៌ត្បូង និងផ្លែមៀនប៉ៃលិន។',
      },
      traditions: [
        { en: 'Robam Kngork Pailin (Pailin Peacock Dance)', km: 'របាំក្ងោកប៉ៃលិន' },
        { en: 'Wat Phnom Yat hillside pilgrimage', km: 'ពិធីបុណ្យនៅវត្តភ្នំយ៉ាត' },
      ],
      milestones: [
        { period: '1922', event: { en: 'Wat Phnom Yat pagoda constructed in Kola/Shan architectural style', km: 'សាងសង់វត្តភ្នំយ៉ាតតាមរចនាបថកូឡា' } },
        { period: '2008', event: { en: 'Elevated from municipality to full province of Pailin', km: 'ដំឡើងឋានៈពីក្រុងទៅជាខេត្តប៉ៃលិន' } },
      ],
    },
    economy: {
      summary: {
        en: 'Led by high-value Pailin longan (tangan) fruit exports, cassava, corn, and cross-border commerce at Phsar Prum.',
        km: 'នាំមុខដោយការនាំចេញមៀនប៉ៃលិន ដំឡូងមី ពោត និងពាណិជ្ជកម្មច្រកព្រំដែនផ្សារព្រំ។',
      },
      keyProducts: [
        { en: 'Pailin Longan (Cambodia’s signature longan variety)', km: 'មៀនប៉ៃលិន' },
        { en: 'Cassava, corn & gemstone crafts', km: 'ដំឡូងមី ពោត និងត្បូង' },
      ],
      sectors: [
        { en: 'Orchard Agriculture', km: 'កសិកម្មផ្លែឈើ' },
        { en: 'Border Trade', km: 'ពាណិជ្ជកម្មព្រំដែន' },
      ],
      transport: {
        en: 'National Road 57 links Pailin directly to Battambang and the Thai border.',
        km: 'ផ្លូវជាតិលេខ ៥៧ តភ្ជាប់ទៅបាត់ដំបង និងព្រំដែនថៃ។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
  {
    id: 'preah-sihanouk',
    name: { en: 'Preah Sihanouk', km: 'ព្រះសីហនុ' },
    isoCode: 'KH-18',
    capital: { en: 'Sihanoukville', km: 'ក្រុងព្រះសីហនុ' },
    region: 'coastal',
    isCapitalMunicipality: false,
    ...g('preah-sihanouk'),
    areaKm2: 1938,
    population: { total: 234702, year: 2024, sourceType: 'official-survey', census2019: 310072 },
    populationDensity: 121.1,
    overview: {
      en: 'Cambodia’s premier maritime gateway hosts the nation’s only deep-water international seaport alongside the forested mangrove coast of Ream National Park and the turquoise Gulf of Thailand islands of Koh Rong and Koh Rong Samloem.',
      km: 'ជាច្រកសមុទ្រអន្តរជាតិដ៏សំខាន់បំផុតរបស់កម្ពុជា ខេត្តព្រះសីហនុមានកំពង់ផែទឹកជ្រៅ ឧទ្យានជាតិរាម និងប្រជុំកោះកោះរ៉ុង និងកោះរ៉ុងសន្លឹម។',
    },
    geography: {
      terrain: {
        en: 'Hilly coastal peninsula fringed by white-sand bays, mangrove estuaries, and more than 30 offshore islands in the Gulf of Thailand.',
        km: 'ឧបទ្វីបឆ្នេរសមុទ្រមានឆ្នេរខ្សាច់ស ព្រៃកោងកាង និងកោះជាង ៣០ នៅឈូងសមុទ្រថៃ។',
      },
      mountains: ['Kbal Chhay hills', 'Ream coastal hills'],
      rivers: ['Prek Tuek Sap'],
      lakes: ['Coastal lagoons & Kbal Chhay reservoir'],
      climate: {
        en: 'Warm maritime tropical climate with bright dry-season island seas (November–April) and lush monsoon rains.',
        km: 'អាកាសធាតុសមុទ្រត្រូពិក មានទឹកសមុទ្រថ្លាស្អាតនៅរដូវប្រាំង (វិច្ឆិកា–មេសា)។',
      },
      naturalResources: {
        en: 'Coral reefs and marine national park around Koh Rong, deep-water harbor, coastal fisheries.',
        km: 'ផ្កាថ្ម និងឧទ្យានជាតិសមុទ្រកោះរ៉ុង កំពង់ផែទឹកជ្រៅ និងជលផលសមុទ្រ។',
      },
      neighbors: ['koh-kong', 'kampong-speu', 'kampot'],
    },
    historyAndCulture: {
      summary: {
        en: 'Constructed in the late 1950s under Prince Norodom Sihanouk to give newly independent Cambodia direct deep-sea trade access, the province has evolved into both an industrial port hub and a marine tourism destination.',
        km: 'កសាងឡើងនៅចុងទសវត្សរ៍ឆ្នាំ ១៩៥០ ក្រោមព្រះរាជតម្រិះសម្តេចព្រះនរោត្តម សីហនុ ដើម្បីផ្តល់កំពង់ផែសមុទ្រឯករាជ្យដល់កម្ពុជា។',
      },
      culturalIdentity: {
        en: 'Maritime port heritage blended with island fishing communities and marine conservation across the Koh Rong Archipelago.',
        km: 'វប្បធម៌កំពង់ផែសមុទ្រ សហគមន៍នេសាទតាមកោះ និងការអភិរក្សសមុទ្រ។',
      },
      traditions: [
        { en: 'Coastal Sea Festival & artisanal island fishing', km: 'ពិធីបុណ្យសមុទ្រ និងការនេសាទប្រពៃណីតាមកោះ' },
      ],
      milestones: [
        { period: '1960', event: { en: 'Sihanoukville Autonomous Deep-Sea Port officially opened', km: 'សម្ពោធកំពង់ផែស្វយ័តក្រុងព្រះសីហនុ' } },
        { period: '2018', event: { en: 'Koh Rong Marine National Park formally designated', km: 'ប្រកាសបង្កើតឧទ្យានជាតិសមុទ្រកោះរ៉ុង' } },
      ],
    },
    economy: {
      summary: {
        en: 'Handles the majority of Cambodia’s containerized maritime trade alongside Special Economic Zones, coastal hospitality, and island tourism.',
        km: 'ជាចំណុចស្នូលនៃការដឹកជញ្ជូនកុងតឺន័រតាមសមុទ្រ តំបន់សេដ្ឋកិច្ចពិសេស និងទេសចរណ៍កោះ។',
      },
      keyProducts: [
        { en: 'Maritime logistics & industrial SEZ exports', km: 'ភស្តុភារកម្មសមុទ្រ និងឧស្សាហកម្ម SEZ' },
        { en: 'Marine seafood & island eco-tourism', km: 'គ្រឿងសមុទ្រ និងទេសចរណ៍កោះ' },
      ],
      sectors: [
        { en: 'Port Logistics & Manufacturing', km: 'កំពង់ផែ និងឧស្សាហកម្ម' },
        { en: 'Island & Coastal Tourism', km: 'ទេសចរណ៍ឆ្នេរ និងកោះ' },
      ],
      transport: {
        en: 'Connected by Phnom Penh–Sihanoukville Expressway, National Road 4, Southern Railway, deep-sea port, and Sihanouk International Airport.',
        km: 'តភ្ជាប់ដោយផ្លូវល្បឿនលឿន ផ្លូវជាតិលេខ ៤ ផ្លូវដែក កំពង់ផែ និងអាកាសយានដ្ឋានអន្តរជាតិព្រះសីហនុ។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'preah-vihear',
    name: { en: 'Preah Vihear', km: 'ព្រះវិហារ' },
    isoCode: 'KH-13',
    capital: { en: 'Preah Vihear', km: 'ព្រះវិហារ' },
    region: 'plateau-mountain',
    isCapitalMunicipality: false,
    ...g('preah-vihear'),
    areaKm2: 13788,
    population: { total: 249973, year: 2024, sourceType: 'official-survey', census2019: 254827 },
    populationDensity: 18.1,
    overview: {
      en: 'Bordering Thailand and Laos in northern Cambodia, Preah Vihear safeguards TWO UNESCO World Heritage Sites: the cliff-top sanctuary of Preah Vihear Temple (525 m high on the Dangrek escarpment) and the 10th-century pyramid capital of Koh Ker, plus rare dry-forest wildlife sanctuaries.',
      km: 'ស្ថិតនៅភាគខាងជើងជាប់ព្រំដែនថៃ និងឡាវ ខេត្តព្រះវិហារមានបេតិកភណ្ឌពិភពលោក UNESCO ចំនួនពីរ គឺប្រាសាទព្រះវិហារលើកំពូលភ្នំដងរែក និងរមណីយដ្ឋានប្រាសាទកោះកេរ។',
    },
    geography: {
      terrain: {
        en: 'Expansive northern dry dipterocarp plains rising northward to the sheer 500 m sandstone cliffs of the Dangrek Mountains.',
        km: 'វាលទំនាបព្រៃរបោះភាគខាងជើងឡើងទៅច្រាំងថ្មភក់ជួរភ្នំដងរែកកម្ពស់ជាង ៥០០ ម៉ែត្រ។',
      },
      mountains: ['Dangrek Mountains (Pey Ta Di cliff, 525–625 m)', 'Phnom Tbeng'],
      rivers: ['Stung Sen (upper reaches)', 'O’Skach'],
      lakes: ['Ancient barays at Koh Ker (Rahal) & Preah Khan Kompong Svay'],
      climate: {
        en: 'Tropical savanna with cool dry-season mornings along the Dangrek ridge and monsoon greenery from June to October.',
        km: 'អាកាសធាតុត្រូពិកសាវ៉ាណា មានខ្យល់ត្រជាក់នៅលើជួរភ្នំដងរែក។',
      },
      naturalResources: {
        en: 'Wildlife sanctuaries (Kulen Promtep, Chheb — home to giant ibis), organic wildlife-friendly rice, iron-smelting archaeology.',
        km: 'ដែនជម្រកសត្វព្រៃគូលែនព្រហ្មទេព និងឆែប (ជម្រកសត្វត្រយងយក្ស) និងដីស្រែសរីរាង្គ។',
      },
      neighbors: ['oddar-meanchey', 'siem-reap', 'kampong-thom', 'stung-treng'],
    },
    historyAndCulture: {
      summary: {
        en: 'A sacred northern heartland of the Khmer Empire: Jayavarman IV established his royal capital at Koh Ker (928–944 CE), while successive kings from Yasovarman I to Suryavarman II built the magnificent mountain sanctuary of Preah Vihear.',
        km: 'ជាទឹកដីស័ក្តិសិទ្ធិភាគខាងជើងនៃអាណាចក្រអង្គរ ដែលមានរាជធានីកោះកេរ (៩២៨–៩៤៤) និងប្រាសាទព្រះវិហារ។',
      },
      culturalIdentity: {
        en: 'Unites monumental Khmer temple heritage, indigenous Kui ironworking traditions, and community wildlife conservation (Ibis Rice).',
        km: 'រួមបញ្ចូលមរតកប្រាសាទបុរាណ វប្បធម៌ជនជាតិដើមភាគតិចកួយ និងអង្ករសរីរាង្គអភិរក្សសត្វត្រយង។',
      },
      traditions: [
        { en: 'Kui indigenous forest & historical iron-smelting heritage', km: 'មរតកជនជាតិដើមភាគតិចកួយ' },
        { en: 'Wildlife-friendly organic Ibis Rice farming', km: 'ការដាំដុះអង្ករសរីរាង្គអភិរក្សសត្វត្រយង' },
      ],
      milestones: [
        { period: '2008', event: { en: 'Temple of Preah Vihear inscribed on UNESCO World Heritage List', km: 'ប្រាសាទព្រះវិហារត្រូវបានចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO' } },
        { period: '2023', event: { en: 'Koh Ker archaeological site inscribed on UNESCO World Heritage List', km: 'រមណីយដ្ឋានកោះកេរត្រូវបានចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO' } },
      ],
    },
    economy: {
      summary: {
        en: 'Organic Jasmine rice (Ibis Rice), cashews, cassava, heritage tourism to Preah Vihear and Koh Ker, and eco-birdwatching.',
        km: 'ស្រូវសរីរាង្គ ស្វាយចន្ទី ដំឡូងមី និងទេសចរណ៍បេតិកភណ្ឌពិភពលោក។',
      },
      keyProducts: [
        { en: 'Organic wildlife-friendly Jasmine rice', km: 'អង្ករសរីរាង្គផ្ការំដួល' },
        { en: 'Cashew nuts & forest resins', km: 'គ្រាប់ស្វាយចន្ទី និងជ័រទឹកព្រៃ' },
      ],
      sectors: [
        { en: 'Conservation Agriculture', km: 'កសិកម្មសរីរាង្គអភិរក្ស' },
        { en: 'UNESCO Heritage Tourism', km: 'ទេសចរណ៍បេតិកភណ្ឌពិភពលោក' },
      ],
      transport: {
        en: 'Served by National Roads 62 and 64 connecting Siem Reap, Kampong Thom, and Stung Treng.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៦២ និងលេខ ៦៤។',
      },
    },
    sourceIds: ['nis-cips-2024', 'unesco-preah-vihear', 'unesco-koh-ker', 'geoboundaries-khm'],
  },
  {
    id: 'prey-veng',
    name: { en: 'Prey Veng', km: 'ព្រៃវែង' },
    isoCode: 'KH-14',
    capital: { en: 'Prey Veng', km: 'ព្រៃវែង' },
    region: 'plains',
    isCapitalMunicipality: false,
    ...g('prey-veng'),
    areaKm2: 4883,
    population: { total: 1277867, year: 2024, sourceType: 'official-survey', census2019: 1057720 },
    populationDensity: 261.7,
    overview: {
      en: 'One of Cambodia’s most populous agricultural provinces, Prey Veng stretches across the rich eastern Mekong lowlands from the Tsubasa (Neak Loeung) Bridge to the historic sacred hills of Ba Phnom—associated with the ancient polity of Funan.',
      km: 'ជាខេត្តកសិកម្មដ៏សំខាន់ និងមានប្រជាជនច្រើនជាងគេទីបីនៅកម្ពុជា ខេត្តព្រៃវែងលាតសន្ធឹងលើវាលទំនាបមេគង្គខាងកើត រហូតដល់ភ្នំបាភ្នំដែលជាទីតាំងប្រវត្តិសាស្ត្រសម័យហ្វូណន។',
    },
    geography: {
      terrain: {
        en: 'Expansive flat alluvial plains East of the Mekong with isolated sacred hills at Ba Phnom.',
        km: 'វាលទំនាបល្បាប់ដ៏ធំទូលាយនៅត្រើយខាងកើតទន្លេមេគង្គ អមដោយភ្នំបាភ្នំ។',
      },
      mountains: ['Ba Phnom (139 m)'],
      rivers: ['Mekong River (western boundary)', 'Prek Trabek'],
      lakes: ['Boeung Sne Bird Sanctuary'],
      climate: {
        en: 'Tropical monsoon supporting extensive wet- and dry-season rice agriculture.',
        km: 'អាកាសធាតុត្រូពិកមូសុង អំណោយផលដល់ការធ្វើស្រែប្រាំង និងស្រែវស្សា។',
      },
      naturalResources: {
        en: 'Highly productive rice plains, freshwater wetlands (Boeung Sne), palm groves.',
        km: 'ដីស្រែមានជីជាតិ តំបន់ដីសើមបឹងស្នេហ៍ និងដើមត្នោត។',
      },
      neighbors: ['kampong-cham', 'tboung-khmum', 'svay-rieng', 'kandal'],
    },
    historyAndCulture: {
      summary: {
        en: 'Ba Phnom is widely linked by historians to Vyadhapura, an important early sacred mountain center of the Funan era (1st–6th century CE), alongside centuries-old rural Khmer monastic traditions.',
        km: 'បាភ្នំត្រូវបានប្រវត្តិវិទូផ្សារភ្ជាប់នឹងរាជធានីវ្យាធបុរៈសម័យហ្វូណន និងពិធីបុណ្យប្រពៃណីបុរាណ។',
      },
      culturalIdentity: {
        en: 'Deeply rooted Khmer agrarian life, traditional music (Chapei Dang Veng & Ayai), and seasonal bird sanctuaries.',
        km: 'វប្បធម៌កសិកម្មខ្មែរប្រពៃណី ចាប៉ីដងវែង អាយ៉ៃ និងការអភិរក្សសត្វស្លាបបឹងស្នេហ៍។',
      },
      traditions: [
        { en: 'Traditional rice-planting & Pchum Ben community festivals', km: 'ពិធីបុណ្យប្រពៃណីជនបទ និងភ្ជុំបិណ្ឌ' },
        { en: 'Ba Phnom historic sacred hill rituals', km: 'ពិធីប្រពៃណីនៅតំបន់ប្រវត្តិសាស្ត្របាភ្នំ' },
      ],
      milestones: [
        { period: '1st–6th c. CE', event: { en: 'Ba Phnom area associated with early Funan royal ritual center', km: 'តំបន់បាភ្នំជាមជ្ឈមណ្ឌលស័ក្តិសិទ្ធិសម័យហ្វូណន' } },
        { period: '2015', event: { en: 'Tsubasa (Neak Loeung) cable-stayed Mekong bridge opens on NR1', km: 'សម្ពោធស្ពានត្សឹបាសា (អ្នកលឿង) លើផ្លូវជាតិលេខ ១' } },
      ],
    },
    economy: {
      summary: {
        en: 'Consistently among Cambodia’s top rice-producing provinces, complemented by freshwater aquaculture, livestock, and cross-border agricultural trade.',
        km: 'ជាខេត្តផលិតស្រូវឈានមុខគេមួយរបស់កម្ពុជា បន្ថែមលើវារីវប្បកម្ម និងពាណិជ្ជកម្មកសិផល។',
      },
      keyProducts: [
        { en: 'Paddy rice (top national output)', km: 'ស្រូវ និងអង្ករ' },
        { en: 'Freshwater fish, lotus & seasonal vegetables', km: 'ត្រីទឹកសាប ផ្កាឈូក និងបន្លែ' },
      ],
      sectors: [
        { en: 'Rice & Cereal Agriculture', km: 'កសិកម្មស្រូវ' },
        { en: 'Agro-trade & Logistics', km: 'ពាណិជ្ជកម្មកសិផល' },
      ],
      transport: {
        en: 'Connected by National Roads 1, 8, and 11 and the Tsubasa Mekong Bridge.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ១ លេខ ៨ លេខ ១១ និងស្ពានត្សឹបាសា។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
  {
    id: 'pursat',
    name: { en: 'Pursat', km: 'ពោធិ៍សាត់' },
    isoCode: 'KH-15',
    capital: { en: 'Pursat', km: 'ពោធិ៍សាត់' },
    region: 'tonle-sap',
    isCapitalMunicipality: false,
    ...g('pursat'),
    areaKm2: 12692,
    population: { total: 516072, year: 2024, sourceType: 'official-survey', census2019: 419952 },
    populationDensity: 40.7,
    overview: {
      en: 'Spanning from the floating villages of Kampong Luong on Tonle Sap Lake all the way up into the dramatic hairpin passes of Phnom 1500 in the Cardamom Mountains, Pursat is celebrated for marble sculpture, sweet Pursat oranges, and pristine mountain ecology.',
      km: 'លាតសន្ធឹងពីភូមិបណ្តែតទឹកកំពង់ហ្លួងលើបឹងទន្លេសាប រហូតដល់ផ្លូវបត់ភ្នំ ១៥០០ នៃជួរភ្នំក្រវាញ ខេត្តពោធិ៍សាត់ល្បីល្បាញដោយចម្លាក់ថ្មកែវ និងក្រូចពោធិ៍សាត់។',
    },
    geography: {
      terrain: {
        en: 'Extraordinary elevation contrast: from Tonle Sap flooded forests (10 m) across rice plains to Phnom Samkos (1,717 m) in the western Cardamom range.',
        km: 'លក្ខណៈភូមិសាស្ត្រសម្បូរបែបពីបឹងទន្លេសាប ដល់កំពូលភ្នំសំកុស (១,៧១៧ ម៉ែត្រ) ក្នុងជួរភ្នំក្រវាញ។',
      },
      mountains: ['Phnom Samkos (1,717 m — 2nd highest peak in Cambodia)', 'Phnom 1500 (Veal Veng)', 'Cardamom Mountains'],
      rivers: ['Pursat River'],
      lakes: ['Tonle Sap (southwestern shore)'],
      climate: {
        en: 'Warm lowland plains transitioning to misty, cool montane rainforests in Veal Veng district.',
        km: 'វាលទំនាបក្តៅ និងអាកាសធាតុត្រជាក់អ័ព្ទនៅស្រុកវាលវែង។',
      },
      naturalResources: {
        en: 'Pursat marble (pagodite/soapstone), Phnom Samkos Wildlife Sanctuary, Tonle Sap fisheries.',
        km: 'ថ្មកែវពោធិ៍សាត់ ដែនជម្រកសត្វព្រៃភ្នំសំកុស និងជលផលទន្លេសាប។',
      },
      neighbors: ['battambang', 'kampong-chhnang', 'kampong-speu', 'koh-kong'],
    },
    historyAndCulture: {
      summary: {
        en: 'Honored in Cambodian history through the revered 16th-century national hero Oknha Khleang Moeung, Pursat has long been a cultural hub of traditional stone carving and floating Tonle Sap communities.',
        km: 'ជាទឹកដីប្រវត្តិសាស្ត្ររបស់ឧកញ៉ាឃ្លាំងមឿង និងជាមជ្ឈមណ្ឌលចម្លាក់ថ្មកែវប្រពៃណីខ្មែរ។',
      },
      culturalIdentity: {
        en: 'Famed for finely carved Pursat marble statues, floating villages at Kampong Luong, and scenic mountain passes in Veal Veng.',
        km: 'ល្បីល្បាញដោយចម្លាក់ថ្មកែវពោធិ៍សាត់ ភូមិបណ្តែតទឹកកំពង់ហ្លួង និងទេសភាពវាលវែង។',
      },
      traditions: [
        { en: 'Traditional Pursat marble (thmar keo) sculpture', km: 'សិប្បកម្មចម្លាក់ថ្មកែវពោធិ៍សាត់' },
        { en: 'Annual commemorations at Neak Ta Khleang Moeung shrine', km: 'ពិធីគោរពវិញ្ញាណក្ខន្ធអ្នកតាឃ្លាំងមឿង' },
      ],
      milestones: [
        { period: '1993', event: { en: 'Phnom Samkos Wildlife Sanctuary established across western Cardamom peaks', km: 'បង្កើតដែនជម្រកសត្វព្រៃភ្នំសំកុស' } },
      ],
    },
    economy: {
      summary: {
        en: 'Rice farming, citrus orchards, freshwater fishing, marble handicrafts, clean energy, and mountain eco-tourism along National Road 55.',
        km: 'កសិកម្មស្រូវ ចម្ការក្រូច នេសាទ ចម្លាក់ថ្មកែវ និងអេកូទេសចរណ៍ភ្នំ ១៥០០។',
      },
      keyProducts: [
        { en: 'Pursat marble carvings & Pursat oranges', km: 'ចម្លាក់ថ្មកែវ និងក្រូចពោធិ៍សាត់' },
        { en: 'Rice & Tonle Sap fish products', km: 'ស្រូវ និងផលិតផលត្រីទន្លេសាប' },
      ],
      sectors: [
        { en: 'Agriculture & Fisheries', km: 'កសិកម្ម និងជលផល' },
        { en: 'Artisan Carving & Eco-tourism', km: 'សិប្បកម្ម និងអេកូទេសចរណ៍' },
      ],
      transport: {
        en: 'Served by National Road 5, Northern Railway, and scenic National Road 55 across the Cardamoms.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៥ ផ្លូវដែក និងផ្លូវជាតិលេខ ៥៥ ឆ្លងជួរភ្នំក្រវាញ។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'ratanakiri',
    name: { en: 'Ratanakiri', km: 'រតនគិរី' },
    isoCode: 'KH-16',
    capital: { en: 'Banlung', km: 'បានលុង' },
    region: 'plateau-mountain',
    isCapitalMunicipality: false,
    ...g('ratanakiri'),
    areaKm2: 10782,
    population: { total: 235852, year: 2024, sourceType: 'official-survey', census2019: 217453 },
    populationDensity: 21.9,
    overview: {
      en: 'Meaning “Mountain of Jewels,” northeastern Ratanakiri is a volcanic red-earth plateau dotted with waterfalls, the emerald crater lake of Yeak Laom, remote Virachey National Park, and diverse highland indigenous cultures.',
      km: 'មានន័យថា «ភ្នំត្បូង» ខេត្តរតនគិរីជាខ្ពង់រាបដីក្រហមភ្នំភ្លើង សម្បូរដោយទឹកជ្រោះ បឹងភ្នំភ្លើងយក្សឡោម ឧទ្យានជាតិវីរៈជ័យ និងវប្បធម៌ជនជាតិដើមភាគតិចចម្រុះ។',
    },
    geography: {
      terrain: {
        en: 'Volcanic basalt plateau ringed by the Sesan and Srepok rivers and rising northward into the remote Annamite ranges of Virachey National Park.',
        km: 'ខ្ពង់រាបថ្មបាសាល់ហ៊ុមព័ទ្ធដោយទន្លេសេសាន និងស្រែពក ឡើងទៅជួរភ្នំឧទ្យានជាតិវីរៈជ័យ។',
      },
      mountains: ['Annamite Foothills (Virachey)', 'Phnom Svay', 'Veal Thom grasslands'],
      rivers: ['Sesan River', 'Srepok River'],
      lakes: ['Yeak Laom Volcanic Crater Lake'],
      climate: {
        en: 'Highland tropical monsoon with cool dry-season mornings and abundant summer rains.',
        km: 'អាកាសធាតុខ្ពង់រាបត្រូពិក មានរដូវប្រាំងត្រជាក់ស្រួល។',
      },
      naturalResources: {
        en: 'Blue zircon gemstones, volcanic red soils, Virachey rainforest biodiversity, cascading basalt waterfalls.',
        km: 'ត្បូងកែវពណ៌ខៀវ ដីក្រហមភ្នំភ្លើង ជីវចម្រុះឧទ្យានជាតិវីរៈជ័យ និងទឹកជ្រោះធម្មជាតិ។',
      },
      neighbors: ['stung-treng', 'mondulkiri'],
    },
    historyAndCulture: {
      summary: {
        en: 'Ancestral home to Tampuan, Jarai, Kreung, Brao, Kavet, and Kachok indigenous peoples, Ratanakiri became a separate province in 1959 and preserves rich highland oral traditions and woven crafts.',
        km: 'ជាទឹកដីជនជាតិដើមភាគតិចទំពួន ចារ៉ាយ គ្រឹង ព្រៅ កាវែត និងកាចក់ និងត្រូវបានបង្កើតជាខេត្តក្នុងឆ្នាំ ១៩៥៩។',
      },
      culturalIdentity: {
        en: 'Celebrated for Tampuan guardianship of Yeak Laom Lake, indigenous weaving, Jarai carved burial statuary, and blue zircon gem cutting.',
        km: 'ល្បីល្បាញដោយការគ្រប់គ្រងបឹងយក្សឡោមដោយសហគមន៍ទំពួន តម្បាញជនជាតិដើម និងត្បូងរតនគិរី។',
      },
      traditions: [
        { en: 'Tampuan stewardship of sacred Yeak Laom Crater Lake', km: 'ការអភិរក្សបឹងយក្សឡោមដោយសហគមន៍ជនជាតិទំពួន' },
        { en: 'Highland indigenous gong festivals & backstrap weaving', km: 'ពិធីបុណ្យគង និងតម្បាញជនជាតិដើមភាគតិច' },
      ],
      milestones: [
        { period: '1959', event: { en: 'Ratanakiri established as a province from Stung Treng', km: 'បង្កើតជាខេត្តរតនគិរីដោយឡែកពីស្ទឹងត្រែង' } },
        { period: '1993', event: { en: 'Virachey National Park established (ASEAN Heritage Park)', km: 'បង្កើតឧទ្យានជាតិវីរៈជ័យ' } },
      ],
    },
    economy: {
      summary: {
        en: 'Driven by cashew, rubber, pepper, coffee, artisanal zircon gemstones, and community highland eco-tourism.',
        km: 'ពឹងផ្អែកលើស្វាយចន្ទី កៅស៊ូ ម្រេច កាហ្វេ ត្បូង និងអេកូទេសចរណ៍ខ្ពង់រាប។',
      },
      keyProducts: [
        { en: 'Ratanakiri blue zircon gemstones', km: 'ត្បូងកែវរតនគិរី' },
        { en: 'Cashews, rubber, highland pepper & cassava', km: 'ស្វាយចន្ទី កៅស៊ូ ម្រេច និងដំឡូងមី' },
      ],
      sectors: [
        { en: 'Highland Agro-industry', km: 'កសិ-ឧស្សាហកម្មខ្ពង់រាប' },
        { en: 'Eco-tourism & Trekking', km: 'អេកូទេសចរណ៍ និងដើរព្រៃ' },
      ],
      transport: {
        en: 'Connected by National Road 78 to Stung Treng and Vietnam, and NR76 south to Mondulkiri.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៧៨ និងផ្លូវជាតិលេខ ៧៦។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'stung-treng',
    name: { en: 'Stung Treng', km: 'ស្ទឹងត្រែង' },
    isoCode: 'KH-19',
    capital: { en: 'Stung Treng', km: 'ស្ទឹងត្រែង' },
    region: 'plateau-mountain',
    isCapitalMunicipality: false,
    ...g('stung-treng'),
    areaKm2: 11092,
    population: { total: 176488, year: 2024, sourceType: 'official-survey', census2019: 165710 },
    populationDensity: 15.9,
    overview: {
      en: 'Where the great Mekong enters Cambodia from Laos and merges with the Sekong, Sesan, and Srepok tributaries, Stung Treng protects internationally recognized Ramsar flooded-forest wetlands, dramatic border rapids at Preah Nimith, and quiet river-island biodiversity.',
      km: 'ជាចំណុចដែលទន្លេមេគង្គហូរចូលកម្ពុជា និងប្រសព្វជាមួយទន្លេសេកុង សេសាន និងស្រែពក ខេត្តស្ទឹងត្រែងមានតំបន់ដីសើមរ៉ាមសារព្រៃលិចទឹក និងទឹកជ្រោះព្រះនិមិត្ត។',
    },
    geography: {
      terrain: {
        en: 'Major four-river confluence basin with seasonally flooded Mekong braided channels, rocky rapids, and northern forested plateaus.',
        km: 'អាងប្រសព្វទន្លេធំៗបួន មានព្រៃលិចទឹកតាមដងទន្លេមេគង្គ និងទឹកជ្រោះតាមព្រំដែន។',
      },
      mountains: ['Northern border hills along Laos frontier'],
      rivers: ['Mekong River', 'Sekong River', 'Sesan River', 'Srepok River'],
      lakes: ['Stung Treng Ramsar Flooded Forest Wetlands'],
      climate: {
        en: 'Tropical monsoon shaped by vast river hydrology and monsoon inflows from the Upper Mekong and Annamite ranges.',
        km: 'អាកាសធាតុត្រូពិកមូសុង ផ្សារភ្ជាប់នឹងប្រព័ន្ធទន្លេមេគង្គលើ។',
      },
      naturalResources: {
        en: 'Ramsar wetland ecosystems, migratory freshwater fish corridors, wild river forests, silk weaving.',
        km: 'ប្រព័ន្ធអេកូឡូស៊ីដីសើមរ៉ាមសារ ជម្រកត្រីទន្លេមេគង្គ និងព្រៃឈើ។',
      },
      neighbors: ['preah-vihear', 'kampong-thom', 'kratie', 'mondulkiri', 'ratanakiri'],
    },
    historyAndCulture: {
      summary: {
        en: 'A historic crossroads linking early Khmer Chenla sanctuaries (Thala Borivat, 7th c.) with Mekong trade routes into Laos, Stung Treng’s riverfront hosts Khmer, Lao, and indigenous Brao and Kavet communities.',
        km: 'ជាចំណុចប្រសព្វប្រវត្តិសាស្ត្រសម័យចេនឡា (ថាឡាបរិវ៉ាត់) និងពាណិជ្ជកម្មតាមទន្លេមេគង្គរវាងកម្ពុជា និងឡាវ។',
      },
      culturalIdentity: {
        en: 'Known for Mekhong Blue handwoven silk, flooded-forest kayaking at O’Svay, and multicultural river traditions.',
        km: 'ល្បីល្បាញដោយសូត្រតម្បាញស្ទឹងត្រែង អេកូទេសចរណ៍ព្រៃលិចទឹកអូរស្វាយ និងវប្បធម៌តាមដងទន្លេ។',
      },
      traditions: [
        { en: 'Traditional Mekong silk weaving (Mekong Blue)', km: 'តម្បាញសូត្រប្រពៃណីស្ទឹងត្រែង' },
        { en: 'Community-led flooded forest eco-tourism at O’Svay', km: 'អេកូទេសចរណ៍ព្រៃលិចទឹកអូរស្វាយ' },
      ],
      milestones: [
        { period: '1999', event: { en: 'Middle Stretches of the Mekong River North of Stung Treng designated a Ramsar Site', km: 'ដងទន្លេមេគង្គខាងជើងស្ទឹងត្រែងត្រូវបានទទួលស្គាល់ជាតំបន់រ៉ាមសារ' } },
      ],
    },
    economy: {
      summary: {
        en: 'River fisheries, cashews, rubber, hydropower, border trade with Laos, and wetland eco-tourism.',
        km: 'នេសាទតាមទន្លេ ស្វាយចន្ទី កៅស៊ូ វារីអគ្គិសនី និងអេកូទេសចរណ៍ដីសើម។',
      },
      keyProducts: [
        { en: 'Mekong freshwater fish & artisan silk', km: 'ត្រីទន្លេមេគង្គ និងសូត្រតម្បាញ' },
        { en: 'Cashew nuts & rubber', km: 'គ្រាប់ស្វាយចន្ទី និងកៅស៊ូ' },
      ],
      sectors: [
        { en: 'Agriculture & Fisheries', km: 'កសិកម្ម និងជលផល' },
        { en: 'Wetland Eco-tourism & Energy', km: 'អេកូទេសចរណ៍ និងថាមពល' },
      ],
      transport: {
        en: 'Major junction of National Roads 7, 9, and 78 with bridges across the Mekong and Sekong rivers.',
        km: 'ចំណុចប្រសព្វផ្លូវជាតិលេខ ៧ លេខ ៩ លេខ ៧៨ និងស្ពានមេគង្គ-សេកុង។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'svay-rieng',
    name: { en: 'Svay Rieng', km: 'ស្វាយរៀង' },
    isoCode: 'KH-20',
    capital: { en: 'Svay Rieng', km: 'ស្វាយរៀង' },
    region: 'plains',
    isCapitalMunicipality: false,
    ...g('svay-rieng'),
    areaKm2: 2966,
    population: { total: 613159, year: 2024, sourceType: 'official-survey', census2019: 525632 },
    populationDensity: 206.7,
    overview: {
      en: 'Projecting southeastward as Cambodia’s “Parrot’s Beak” along the border with Vietnam, Svay Rieng blends tranquil flat rice plains and historical temple mounds at Prey Bassac with Bavet’s booming industrial Special Economic Zones.',
      km: 'ស្ថិតនៅភាគអាគ្នេយ៍ប្រទេសជាប់ព្រំដែនវៀតណាម ខេត្តស្វាយរៀងរួមបញ្ចូលវាលស្រែដ៏ធំទូលាយ រមណីយដ្ឋានព្រៃបាសាក់ និងតំបន់សេដ្ឋកិច្ចពិសេសក្រុងបាវិត។',
    },
    geography: {
      terrain: {
        en: 'Remarkably flat alluvial Mekong-Vam Co delta plains crisscrossed by irrigation canals and the Waiko River.',
        km: 'វាលទំនាបរាបស្មើ ឆ្លងកាត់ដោយទន្លេវ៉ៃកូ និងប្រឡាយធារាសាស្ត្រ។',
      },
      mountains: [],
      rivers: ['Waiko River (Prek Kampong Trabek)'],
      lakes: ['Seasonal floodplain basins'],
      climate: {
        en: 'Warm tropical monsoon supporting double-cropped irrigated rice paddies.',
        km: 'អាកាសធាតុត្រូពិកមូសុង អំណោយផលដល់កសិកម្មស្រូវពីររដូវ។',
      },
      naturalResources: {
        en: 'Alluvial paddy lands and strategic cross-border industrial corridors.',
        km: 'ដីស្រែល្បាប់ និងច្រកឧស្សាហកម្មព្រំដែន។',
      },
      neighbors: ['prey-veng'],
    },
    historyAndCulture: {
      summary: {
        en: 'Archaeological temple remains at Prey Bassac attest to early Khmer settlement across the southeastern plains, while contemporary Svay Rieng connects Cambodia to regional Southeast Asian trade corridors along Asian Highway 1.',
        km: 'ប្រាសាទបុរាណនៅព្រៃបាសាក់បង្ហាញពីការតាំងទីលំនៅខ្មែរតាំងពីបុរាណ ហើយបច្ចុប្បន្នជាច្រកពាណិជ្ជកម្មដ៏សំខាន់តាមផ្លូវជាតិលេខ ១។',
      },
      culturalIdentity: {
        en: 'Community pagoda traditions, Khmer rural hospitality, and dynamic border industrial towns.',
        km: 'ប្រពៃណីវត្តអារាមជនបទ និងភាពរីកចម្រើននៃទីក្រុងឧស្សាហកម្មព្រំដែន។',
      },
      traditions: [
        { en: 'Traditional Waiko River boat races & pagoda festivals', km: 'ការប្រណាំងទូកទន្លេវ៉ៃកូ និងពិធីបុណ្យវត្តអារាម' },
      ],
      milestones: [
        { period: '2006–present', event: { en: 'Bavet Special Economic Zones expand light manufacturing and export logistics', km: 'តំបន់សេដ្ឋកិច្ចពិសេសបាវិតរីកចម្រើនខ្លាំងលើឧស្សាហកម្មនាំចេញ' } },
      ],
    },
    economy: {
      summary: {
        en: 'One of Cambodia’s fastest-industrializing provinces through Bavet’s Special Economic Zones (bicycles, electronics, footwear, garments), paired with strong rice production.',
        km: 'ឧស្សាហកម្មនាំចេញដ៏សំខាន់នៅតំបន់សេដ្ឋកិច្ចពិសេសបាវិត (កង់ អេឡិចត្រូនិក ស្បែកជើង) រួមជាមួយកសិកម្មស្រូវ។',
      },
      keyProducts: [
        { en: 'Bicycles, light electronics & footwear (Bavet SEZs)', km: 'កង់ អេឡិចត្រូនិក និងស្បែកជើង' },
        { en: 'Paddy rice & livestock', km: 'ស្រូវ និងបសុសត្វ' },
      ],
      sectors: [
        { en: 'Export Manufacturing (SEZs)', km: 'ឧស្សាហកម្មនាំចេញ' },
        { en: 'Rice Agriculture', km: 'កសិកម្មស្រូវ' },
      ],
      transport: {
        en: 'Major international highway corridor on National Road 1 (Asian Highway 1) to Ho Chi Minh City.',
        km: 'ច្រកផ្លូវជាតិលេខ ១ (ផ្លូវហាយវេអាស៊ីលេខ ១) តភ្ជាប់ទៅប្រទេសវៀតណាម។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
  {
    id: 'takeo',
    name: { en: 'Takeo', km: 'តាកែវ' },
    isoCode: 'KH-21',
    capital: { en: 'Doun Kaev', km: 'ដូនកែវ' },
    region: 'plains',
    isCapitalMunicipality: false,
    ...g('takeo'),
    areaKm2: 3563,
    population: { total: 1097243, year: 2024, sourceType: 'official-survey', census2019: 900914 },
    populationDensity: 308.0,
    overview: {
      en: 'Revered as the “Cradle of Cambodian Civilization,” southern Takeo preserves Angkor Borei and the 6th-century hilltop temple of Phnom Da from the Funan era, the 11th-century sandstone sanctuary of Phnom Chisor, fine Khmer hol silk weaving, and famous giant freshwater prawns.',
      km: 'ត្រូវបានប្រសិទ្ធនាមថា «ទឹកដីកំណើតអរិយធម៌ខ្មែរ» ខេត្តតាកែវមានតំបន់បុរាណអង្គរបុរី និងប្រាសាទភ្នំដាសម័យហ្វូណន ប្រាសាទភ្នំជីសូរ សិប្បកម្មតម្បាញហូល និងបង្កងតាកែវដ៏ល្បី។',
    },
    geography: {
      terrain: {
        en: 'Fertile southern alluvial plains dotted with ancient granite hills (Phnom Chisor, Phnom Da, Phnom Bayang) and seasonal floodplain wetlands.',
        km: 'វាលទំនាបល្បាប់ភាគខាងត្បូង អមដោយភ្នំប្រវត្តិសាស្ត្រដូចជា ភ្នំជីសូរ ភ្នំដា និងភ្នំបាយ៉ង់។',
      },
      mountains: ['Phnom Chisor', 'Phnom Da', 'Phnom Bayang (313 m)', 'Phnom Tamao'],
      rivers: ['Angkor Borei historic canals & Bassac tributaries'],
      lakes: ['Tonle Bati', 'Boeung Takeo'],
      climate: {
        en: 'Tropical monsoon with seasonal monsoon inundation around Angkor Borei recreating ancient delta waterways.',
        km: 'អាកាសធាតុត្រូពិកមូសុង មានទឹកលិចវាលទំនាបនៅរដូវវស្សាជុំវិញអង្គរបុរី។',
      },
      naturalResources: {
        en: 'Fertile double-crop rice plains, freshwater prawns, granite hills, Phnom Tamao Wildlife Rescue Centre.',
        km: 'ដីស្រែមានជីជាតិ បង្កងទឹកសាប និងមជ្ឈមណ្ឌលសង្គ្រោះសត្វព្រៃភ្នំតាម៉ៅ។',
      },
      neighbors: ['kandal', 'kampong-speu', 'kampot'],
    },
    historyAndCulture: {
      summary: {
        en: 'Archaeological excavations at Angkor Borei reveal urban habitation dating back to ~400 BCE and monumental Funan-period brick temples and sculptures at Phnom Da, followed by Angkorian hilltop sanctuaries at Phnom Chisor and Ta Prohm of Tonle Bati.',
        km: 'កំណាយបុរាណវិទ្យានៅអង្គរបុរីបង្ហាញពីការតាំងទីលំនៅតាំងពីប្រហែល ៤០០ ឆ្នាំមុនគ.ស. និងស្នាដៃប្រាសាទភ្នំដា ភ្នំជីសូរ និងតាព្រហ្មទន្លេបាទី។',
      },
      culturalIdentity: {
        en: 'Celebrated for master Khmer ikat silk weavers, ancient archaeological heritage, and Phnom Tamao wildlife conservation.',
        km: 'ល្បីល្បាញដោយសិប្បកម្មតម្បាញហូលតាកែវ មរតកបុរាណវិទ្យា និងការសង្គ្រោះសត្វព្រៃភ្នំតាម៉ៅ។',
      },
      traditions: [
        { en: 'Master Khmer Hol (ikat) silk weaving in Samraong & Prey Kabbas', km: 'តម្បាញហូលប្រពៃណីនៅសំរោង និងព្រៃកប្បាស' },
        { en: 'Pilgrimage ascents to Phnom Chisor & Phnom Da', km: 'ការឡើងទស្សនាប្រាសាទភ្នំជីសូរ និងភ្នំដា' },
      ],
      milestones: [
        { period: '6th c. CE', event: { en: 'Phnom Da brick sanctuary and iconic Vishnuite sculptures crafted', km: 'ការកសាងប្រាសាទភ្នំដា និងចម្លាក់បដិមាសម័យភ្នំដា' } },
        { period: '11th c. CE', event: { en: 'Suryavarman I constructs Phnom Chisor hilltop sanctuary', km: 'ព្រះបាទសូរ្យវរ្ម័នទី១ កសាងប្រាសាទភ្នំជីសូរ' } },
      ],
    },
    economy: {
      summary: {
        en: 'Intensive rice production, freshwater aquaculture (Takeo prawns), handwoven silk, garment manufacturing, and heritage tourism.',
        km: 'កសិកម្មស្រូវ វារីវប្បកម្មបង្កងតាកែវ តម្បាញសូត្រ ឧស្សាហកម្មកាត់ដេរ និងទេសចរណ៍ប្រវត្តិសាស្ត្រ។',
      },
      keyProducts: [
        { en: 'Takeo freshwater prawns & fragrant rice', km: 'បង្កងតាកែវ និងស្រូវក្រអូប' },
        { en: 'Traditional Khmer Hol silk textiles', km: 'សូត្រហូលតាកែវ' },
      ],
      sectors: [
        { en: 'Agriculture & Aquaculture', km: 'កសិកម្ម និងវារីវប្បកម្ម' },
        { en: 'Artisanal Silk & Heritage Tourism', km: 'សិប្បកម្មសូត្រ និងទេសចរណ៍ប្រវត្តិសាស្ត្រ' },
      ],
      transport: {
        en: 'Traversed by National Roads 2 and 3 and the Southern Railway line.',
        km: 'ឆ្លងកាត់ដោយផ្លូវជាតិលេខ ២ លេខ ៣ និងផ្លូវដែកភាគខាងត្បូង។',
      },
    },
    sourceIds: ['nis-cips-2024', 'unesco-tentative-kh', 'geoboundaries-khm'],
  },
  {
    id: 'tboung-khmum',
    name: { en: 'Tboung Khmum', km: 'ត្បូងឃ្មុំ' },
    isoCode: 'KH-25',
    capital: { en: 'Suong', km: 'សួង' },
    region: 'plains',
    isCapitalMunicipality: false,
    ...g('tboung-khmum'),
    areaKm2: 5250,
    population: { total: 889970, year: 2024, sourceType: 'official-survey', census2019: 763735 },
    populationDensity: 169.5,
    overview: {
      en: 'Cambodia’s newest province—created in December 2013 from eastern Kampong Cham—encompasses fertile red-basalt rubber and pepper highlands, the historic Preah Theat Baray temple site, and the prehistoric Neolithic circular earthworks of Memot.',
      km: 'ជាខេត្តថ្មីបំផុតរបស់កម្ពុជាដែលបង្កើតឡើងក្នុងខែធ្នូ ឆ្នាំ ២០១៣ ខេត្តត្បូងឃ្មុំសម្បូរដោយដីក្រហមចម្ការកៅស៊ូ-ម្រេច និងស្ថានីយបុរេប្រវត្តិភូមិមូលមេមត់។',
    },
    geography: {
      terrain: {
        en: 'Gently rolling eastern Mekong floodplains rising eastward into rich volcanic red-soil plateaus across Memot and Ponhea Kraek.',
        km: 'វាលទំនាបត្រើយខាងកើតទន្លេមេគង្គ ឡើងទៅខ្ពង់រាបដីក្រហមនៅស្រុកមេមត់ និងពញាក្រែក។',
      },
      mountains: ['Low volcanic basalt hills of Memot'],
      rivers: ['Mekong River (western border)', 'Prek Chhlong'],
      lakes: ['Preah Theat Baray historic reservoir'],
      climate: {
        en: 'Humid tropical monsoon ideal for perennial tree crops like rubber, black pepper, and cashews.',
        km: 'អាកាសធាតុត្រូពិកមូសុង អំណោយផលដល់ដំណាំកៅស៊ូ ម្រេច និងស្វាយចន្ទី។',
      },
      naturalResources: {
        en: 'Volcanic red basaltic soils (among Cambodia’s finest plantation soils) and archaeological sites.',
        km: 'ដីក្រហមបាសាល់មានជីជាតិខ្ពស់ និងស្ថានីយបុរាណវិទ្យា។',
      },
      neighbors: ['kampong-cham', 'kratie', 'prey-veng'],
    },
    historyAndCulture: {
      summary: {
        en: 'Home to the enigmatic Neolithic Memot circular earthworks (~2500–500 BCE), pre-Angkorian temples such as Preah Theat Baray, and vibrant Khmer and Cham river communities.',
        km: 'ជាទីតាំងនៃភូមិមូលបុរេប្រវត្តិមេមត់ ប្រាសាទព្រះធាតុបារាយណ៍ និងសហគមន៍ខ្មែរ-ចាមដ៏សម្បូរបែប។',
      },
      culturalIdentity: {
        en: 'Rich agricultural heritage, prehistory research centered at the Memot Centre for Archaeology, and modern administrative planning at Suong.',
        km: 'មរតកបុរេប្រវត្តិមេមត់ កសិកម្មដីក្រហម និងការអភិវឌ្ឍទីរួមខេត្តទំនើប។',
      },
      traditions: [
        { en: 'Prehistoric heritage preservation at Memot Centre for Archaeology', km: 'ការអភិរក្សមរតកបុរេប្រវត្តិនៅមជ្ឈមណ្ឌលបុរាណវិទ្យាមេមត់' },
        { en: 'Rubber-tapping & pepper-harvesting rural traditions', km: 'ប្រពៃណីកសិកម្មចម្ការកៅស៊ូ និងម្រេច' },
      ],
      milestones: [
        { period: 'c. 2500–500 BCE', event: { en: 'Neolithic communities construct circular earthwork settlements in Memot', km: 'សហគមន៍បុរេប្រវត្តិកសាងភូមិមូលមេមត់' } },
        { period: 'Dec 2013', event: { en: 'Tboung Khmum formally established as Cambodia’s 25th provincial-level division', km: 'បង្កើតខេត្តត្បូងឃ្មុំជាផ្លូវការជាខេត្តទី ២៥' } },
      ],
    },
    economy: {
      summary: {
        en: 'Leading agro-industrial producer of natural rubber, black pepper, cashews, and tropical fruits, alongside border trade at Trapeang Phlong.',
        km: 'នាំមុខលើកសិ-ឧស្សាហកម្មកៅស៊ូ ម្រេច ស្វាយចន្ទី ផ្លែឈើ និងពាណិជ្ជកម្មច្រកព្រំដែនត្រពាំងផ្លុង។',
      },
      keyProducts: [
        { en: 'Natural rubber & black pepper', km: 'កៅស៊ូធម្មជាតិ និងម្រេច' },
        { en: 'Cashews, durian & cassava', km: 'ស្វាយចន្ទី ទុរេន និងដំឡូងមី' },
      ],
      sectors: [
        { en: 'Plantation Agro-industry', km: 'កសិ-ឧស្សាហកម្មចម្ការ' },
        { en: 'Border Trade', km: 'ពាណិជ្ជកម្មព្រំដែន' },
      ],
      transport: {
        en: 'Served by National Roads 7 and 72 linking the Mekong corridor to Vietnam.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៧ និងលេខ ៧២។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
];
