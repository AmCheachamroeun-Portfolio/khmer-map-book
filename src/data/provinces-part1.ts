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

export const PROVINCES_PART_1: ProvinceProfile[] = [
  {
    id: 'phnom-penh',
    name: { en: 'Phnom Penh', km: 'ភ្នំពេញ' },
    isoCode: 'KH-12',
    capital: { en: 'Phnom Penh', km: 'ភ្នំពេញ' },
    region: 'plains',
    isCapitalMunicipality: true,
    ...g('phnom-penh'),
    areaKm2: 679,
    population: { total: 2352851, year: 2024, sourceType: 'official-survey', census2019: 2281951 },
    populationDensity: 3465.2,
    overview: {
      en: 'Cambodia’s national capital and autonomous municipality sits at the Chaktomuk (“Four Faces”) confluence where the Mekong, Tonle Sap, and Bassac rivers meet. It is the nation’s political, cultural, and economic center, blending 19th-century royal architecture, mid-20th-century New Khmer Architecture, historic Buddhist pagodas, and rapid contemporary urban growth.',
      km: 'រាជធានីភ្នំពេញជាមជ្ឈមណ្ឌលនយោបាយ វប្បធម៌ និងសេដ្ឋកិច្ចរបស់ព្រះរាជាណាចក្រកម្ពុជា ដែលស្ថិតនៅចំណុចប្រសព្វទន្លេចតុមុខ (ទន្លេមេគង្គលើ ទន្លេមេគង្គក្រោម ទន្លេសាប និងទន្លេបាសាក់)។ ទីក្រុងនេះប្រមូលផ្តុំដោយស្ថាបត្យកម្មព្រះបរមរាជវាំង ស្ថាបត្យកម្មខ្មែរទំនើប និងវត្តអារាមបុរាណ។',
    },
    geography: {
      terrain: {
        en: 'Low-lying alluvial river plain (~11 m elevation) shaped by seasonal monsoon flooding and riverine islands along the Mekong and Bassac.',
        km: 'វាលទំនាបល្បាប់តាមដងទន្លេ (កម្ពស់ប្រហែល ១១ ម៉ែត្រ) ដែលទទួលឥទ្ធិពលពីរបបទឹកជំនន់តាមរដូវនៃទន្លេមេគង្គ និងទន្លេបាសាក់។',
      },
      mountains: ['Wat Phnom (man-made sacred hill, 27 m)'],
      rivers: ['Mekong River', 'Tonle Sap River', 'Bassac River', 'Prek Tnaot'],
      lakes: ['Boeung Cheung Ek', 'Boeung Tamok'],
      climate: {
        en: 'Tropical savanna climate with wet southwest monsoon (May–October) and dry northeast monsoon (November–April).',
        km: 'អាកាសធាតុត្រូពិកមូសុង មានរដូវវស្សា (ឧសភា–តុលា) និងរដូវប្រាំង (វិច្ឆិកា–មេសា)។',
      },
      naturalResources: {
        en: 'Freshwater fisheries, alluvial sand and clay deposits, and fertile river-island soils.',
        km: 'ធនធានជលផលទឹកសាប ដីល្បាប់មានជីជាតិតាមកោះ និងដីឥដ្ឋ។',
      },
      neighbors: ['kandal'],
    },
    historyAndCulture: {
      summary: {
        en: 'Associated with the 14th-century founding legend of Lady Penh at Wat Phnom and established as a royal capital by King Ponhea Yat in the 15th century, Phnom Penh became the permanent royal seat in 1866 under King Norodom. In the 1950s–1960s, architect Vann Molyvann and contemporaries shaped an acclaimed modernist civic skyline.',
        km: 'ភ្ជាប់ជាមួយរឿងព្រេងដូនពេញនៅសតវត្សទី១៤ និងបានក្លាយជារាជធានីក្រោមរាជ្យព្រះបាទពញាយ៉ាត មុនពេលក្លាយជារាជធានីអចិន្ត្រៃយ៍ក្នុងឆ្នាំ ១៨៦៦ ក្រោមរាជ្យព្រះបាទនរោត្តម។',
      },
      culturalIdentity: {
        en: 'Home to the Royal Ballet of Cambodia, National Museum collections spanning Funan to post-Angkor periods, and vibrant riverfront Water Festival (Bon Om Touk) boat races.',
        km: 'ជាមជ្ឈមណ្ឌលរបាំព្រះរាជទ្រព្យ សារមន្ទីរជាតិ និងព្រះរាជពិធីបុណ្យអុំទូកនៅតាមដងទន្លេចតុមុខ។',
      },
      traditions: [
        { en: 'Bon Om Touk (Water Festival) river regattas', km: 'ព្រះរាជពិធីបុណ្យអុំទូក បណ្តែតប្រទីប' },
        { en: 'Royal Ballet & Pinpeat classical ensembles', km: 'របាំព្រះរាជទ្រព្យ និងភ្លេងពិណពាទ្យ' },
        { en: 'Traditional pagoda festivals at Wat Ounalom and Wat Langka', km: 'ពិធីបុណ្យប្រពៃណីនៅវត្តឧណ្ណាលោម និងវត្តលង្កា' },
      ],
      milestones: [
        { period: '1372 CE (trad.)', event: { en: 'Legend of Daun Penh founding Wat Phnom', km: 'រឿងព្រេងដូនពេញកសាងវត្តភ្នំ' } },
        { period: '1866', event: { en: 'King Norodom moves the royal court permanently from Oudong to Phnom Penh', km: 'ព្រះបាទនរោត្តមផ្លាស់រាជធានីពីឧត្តុង្គមកភ្នំពេញ' } },
        { period: '1953', event: { en: 'Proclamation of Cambodian Independence', km: 'ការប្រកាសឯករាជ្យជាតិកម្ពុជា' } },
      ],
    },
    economy: {
      summary: {
        en: 'Accounts for the largest share of Cambodia’s national GDP, driven by services, finance, garment and footwear manufacturing, construction, logistics, and cultural tourism.',
        km: 'ជាមជ្ឈមណ្ឌលសេដ្ឋកិច្ចធំជាងគេរបស់ប្រទេស ពឹងផ្អែកលើសេវាកម្ម ហិរញ្ញវត្ថុ ឧស្សាហកម្មកាត់ដេរ សំណង់ និងទេសចរណ៍វប្បធម៌។',
      },
      keyProducts: [
        { en: 'Textiles, garments & light manufacturing', km: 'វាយនភណ្ឌ កាត់ដេរ និងឧស្សាហកម្មស្រាល' },
        { en: 'Financial, digital & hospitality services', km: 'សេវាកម្មហិរញ្ញវត្ថុ ឌីជីថល និងបដិសណ្ឋារកិច្ច' },
        { en: 'Traditional silk & silver handicrafts', km: 'សិប្បកម្មសូត្រ និងប្រាក់ប្រពៃណី' },
      ],
      sectors: [
        { en: 'Services & Finance', km: 'សេវាកម្ម និងហិរញ្ញវត្ថុ' },
        { en: 'Manufacturing & Trade', km: 'ឧស្សាហកម្ម និងពាណិជ្ជកម្ម' },
        { en: 'Cultural Tourism', km: 'ទេសចរណ៍វប្បធម៌' },
      ],
      transport: {
        en: 'Hub of National Roads 1–6, Phnom Penh Autonomous Port, rail connections to Sihanoukville and Poipet, and international aviation links.',
        km: 'ជាចំណុចប្រសព្វផ្លូវជាតិលេខ ១ ដល់ ៦ កំពង់ផែស្វយ័តភ្នំពេញ ផ្លូវដែក និងអាកាសយានដ្ឋានអន្តរជាតិ។',
      },
    },
    sourceIds: ['nis-cips-2024', 'nis-census-2019', 'geoboundaries-khm', 'odc-cambodia'],
  },
  {
    id: 'siem-reap',
    name: { en: 'Siem Reap', km: 'សៀមរាប' },
    isoCode: 'KH-17',
    capital: { en: 'Siem Reap', km: 'សៀមរាប' },
    region: 'tonle-sap',
    isCapitalMunicipality: false,
    ...g('siem-reap'),
    areaKm2: 10299,
    population: { total: 1099825, year: 2024, sourceType: 'official-survey', census2019: 1014234 },
    populationDensity: 106.8,
    overview: {
      en: 'Heartland of the historic Khmer Empire, Siem Reap stretches from the sacred sandstone plateau of Phnom Kulen down across the Angkor Archaeological Park to the northern shores of Tonle Sap Lake. It preserves the densest concentration of monumental Khmer temple architecture in the world.',
      km: 'ជាទឹកដីបេះដូងនៃអាណាចក្រខ្មែរបុរាណ ខេត្តសៀមរាបលាតសន្ធឹងពីខ្ពង់រាបភ្នំគូលែន ឆ្លងកាត់ឧទ្យានបុរាណវិទ្យាអង្គរ រហូតដល់ឆ្នេរខាងជើងនៃបឹងទន្លេសាប។',
    },
    geography: {
      terrain: {
        en: 'Flat lacustrine plain sloping southward from the Kulen sandstone plateau (487 m) toward the flooded forests of Tonle Sap.',
        km: 'វាលទំនាបទ្រេតពីខ្ពង់រាបថ្មភក់ភ្នំគូលែន (កម្ពស់ ៤៨៧ ម៉ែត្រ) ចុះមកព្រៃលិចទឹកនៃបឹងទន្លេសាប។',
      },
      mountains: ['Phnom Kulen (487 m)', 'Phnom Krom', 'Phnom Bok', 'Phnom Bakheng'],
      rivers: ['Siem Reap River', 'Roluos River', 'Puok River'],
      lakes: ['Tonle Sap Lake', 'West Baray', 'East Baray (historic reservoir)'],
      climate: {
        en: 'Tropical monsoon with distinct cool-dry winter season (November–February) and summer rains supporting rice and reservoir replenishment.',
        km: 'អាកាសធាតុត្រូពិកមូសុង មានរដូវត្រជាក់ស្ងួត (វិច្ឆិកា–កុម្ភៈ) និងរដូវភ្លៀងសម្បូរបែប។',
      },
      naturalResources: {
        en: 'Protected tropical forest, sandstone quarries (historical), Tonle Sap freshwater fisheries, and fertile rice plains.',
        km: 'ព្រៃឈើអភិរក្ស ធនធានត្រីទឹកសាបបឹងទន្លេសាប និងដីស្រែមានជីជាតិ។',
      },
      neighbors: ['oddar-meanchey', 'preah-vihear', 'kampong-thom', 'battambang', 'banteay-meanchey'],
    },
    historyAndCulture: {
      summary: {
        en: 'Between the 9th and 15th centuries CE, successive Angkorian capitals—Hariharalaya, Yasodharapura, and Angkor Thom—thrived here, supported by sophisticated baray reservoirs and canals. Inscribed as a UNESCO World Heritage Site in 1992, the Angkor park is managed by the APSARA National Authority.',
        km: 'ពីសតវត្សទី៩ ដល់ទី១៥ រាជធានីអង្គរជាបន្តបន្ទាប់បានរីកចម្រើននៅទីនេះ ដោយមានប្រព័ន្ធធារាសាស្ត្របារាយណ៍ដ៏ទំនើប។ អង្គរត្រូវបានចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO ក្នុងឆ្នាំ ១៩៩២។',
      },
      culturalIdentity: {
        en: 'Living cultural landscape uniting centuries-old Buddhist practice within Angkorian precincts, sandstone carving, lacquerware, silk weaving, and stilt-village communities on Tonle Sap.',
        km: 'ទេសភាពវប្បធម៌រស់រវើកដែលរួមបញ្ចូលជំនឿព្រះពុទ្ធសាសនា ចម្លាក់ថ្ម សិប្បកម្មសូត្រ និងជីវភាពភូមិបណ្តែតទឹកទន្លេសាប។',
      },
      traditions: [
        { en: 'Angkor Sankranta (Khmer New Year cultural celebrations)', km: 'ពិធីបុណ្យអង្គរសង្ក្រាន្ត (ចូលឆ្នាំថ្មីប្រពៃណីជាតិ)' },
        { en: 'Stone carving & golden silk weaving', km: 'ចម្លាក់ថ្មភក់ និងតម្បាញសូត្រមាស' },
        { en: 'Sbek Thom (large shadow-puppet theatre)', km: 'ល្ខោនស្បែកធំ' },
      ],
      milestones: [
        { period: '802 CE', event: { en: 'Jayavarman II consecrated on Phnom Kulen', km: 'ព្រះបាទជ័យវរ្ម័នទី២ ធ្វើពិធីរាជាភិសេកលើភ្នំគូលែន' } },
        { period: 'Early 12th c.', event: { en: 'Construction of Angkor Wat under Suryavarman II', km: 'ការសាងសង់ប្រាសាទអង្គរវត្តក្រោមរាជ្យព្រះបាទសូរ្យវរ្ម័នទី២' } },
        { period: '1992', event: { en: 'Angkor inscribed on UNESCO World Heritage List', km: 'អង្គរត្រូវបានចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO' } },
      ],
    },
    economy: {
      summary: {
        en: 'Cambodia’s foremost cultural tourism destination, complemented by rice farming, freshwater fishing on Tonle Sap, artisanal crafts, and eco-tourism.',
        km: 'ជាគោលដៅទេសចរណ៍វប្បធម៌ឈានមុខគេរបស់កម្ពុជា បន្ថែមលើកសិកម្មស្រូវ នេសាទទន្លេសាប និងសិប្បកម្ម។',
      },
      keyProducts: [
        { en: 'Cultural & heritage tourism services', km: 'សេវាកម្មទេសចរណ៍វប្បធម៌ និងបេតិកភណ្ឌ' },
        { en: 'Jasmine rice & Tonle Sap prahok (fermented fish)', km: 'ស្រូវផ្ការំដួល និងប្រហុកទន្លេសាប' },
        { en: 'Handwoven Khmer silk & stone/wood crafts', km: 'សូត្រខ្មែរ និងសិប្បកម្មចម្លាក់' },
      ],
      sectors: [
        { en: 'Heritage Tourism & Hospitality', km: 'ទេសចរណ៍បេតិកភណ្ឌ និងបដិសណ្ឋារកិច្ច' },
        { en: 'Agriculture & Fisheries', km: 'កសិកម្ម និងជលផល' },
        { en: 'Artisan Crafts', km: 'សិប្បកម្មប្រពៃណី' },
      ],
      transport: {
        en: 'Served by Siem Reap–Angkor International Airport (opened 2023), National Road 6, and seasonal lake ferries.',
        km: 'មានអាកាសយានដ្ឋានអន្តរជាតិសៀមរាប-អង្គរ ផ្លូវជាតិលេខ ៦ និងដឹកជញ្ជូនតាមទន្លេសាប។',
      },
    },
    sourceIds: ['nis-cips-2024', 'unesco-angkor', 'apsara-authority', 'geoboundaries-khm'],
  },
  {
    id: 'battambang',
    name: { en: 'Battambang', km: 'បាត់ដំបង' },
    isoCode: 'KH-2',
    capital: { en: 'Battambang', km: 'បាត់ដំបង' },
    region: 'tonle-sap',
    isCapitalMunicipality: false,
    ...g('battambang'),
    areaKm2: 11702,
    population: { total: 1132017, year: 2024, sourceType: 'official-survey', census2019: 997169 },
    populationDensity: 96.7,
    overview: {
      en: 'Known as Cambodia’s “Rice Bowl” and a renowned cradle of modern Khmer arts and music, Battambang occupies expansive fertile plains between the Sangkae River, western limestone hills, and the Tonle Sap wetlands.',
      km: 'ត្រូវបានគេស្គាល់ថាជា «ជង្រុកស្រូវ» និងជាទឹកដីសិល្បៈតន្ត្រីដ៏ល្បីល្បាញរបស់កម្ពុជា ខេត្តបាត់ដំបងមានវាលស្រែដ៏ធំទូលាយតាមដងស្ទឹងសង្កែ និងភ្នំថ្មកំបោរភាគខាងលិច។',
    },
    geography: {
      terrain: {
        en: 'Broad alluvial rice plains punctuated by isolated limestone karst outcrops (Phnom Sampeau, Phnom Banan) rising to western uplands near Pailin.',
        km: 'វាលទំនាបស្រែដ៏ធំល្វឹងល្វើយ អមដោយភ្នំថ្មកំបោរដាច់ៗដូចជា ភ្នំសំពៅ និងភ្នំបាណន់។',
      },
      mountains: ['Phnom Banan', 'Phnom Sampeau', 'Phnom Kdaong'],
      rivers: ['Sangkae River', 'Moung Russei River'],
      lakes: ['Tonle Sap (western shore & Prek Toal biosphere core)', 'Kamping Puoy Reservoir'],
      climate: {
        en: 'Tropical monsoon with rich wet-season river recharge supporting multiple annual harvests.',
        km: 'អាកាសធាតុត្រូពិកមូសុង អំណោយផលដល់កសិកម្មស្រូវ និងដំណាំហូបផ្លែ។',
      },
      naturalResources: {
        en: 'Fertile agricultural soils, limestone, freshwater wetlands of Prek Toal bird sanctuary.',
        km: 'ដីកសិកម្មមានជីជាតិ ថ្មកំបោរ និងតំបន់ដីសើមអភិរក្សសត្វស្លាបព្រែកទាល់។',
      },
      neighbors: ['banteay-meanchey', 'siem-reap', 'pursat', 'pailin'],
    },
    historyAndCulture: {
      summary: {
        en: 'Settled since Angkorian times—evidenced by 11th-century sandstone temples at Phnom Banan and Wat Ek Phnom—Battambang became a major river trade hub in the 19th and early 20th centuries, leaving well-preserved colonial shophouses and historic wooden homes.',
        km: 'មានប្រវត្តិតាំងពីសម័យអង្គរតាមរយៈប្រាសាទភ្នំបាណន់ និងវត្តឯកភ្នំ ខេត្តបាត់ដំបងជាមជ្ឈមណ្ឌលពាណិជ្ជកម្មដ៏សំខាន់ និងជាស្រុកកំណើតសិល្បករខ្មែរល្បីៗជាច្រើន។',
      },
      culturalIdentity: {
        en: 'Celebrated for contemporary circus arts (Phare Ponleu Selpak), visual arts, classic golden-era Khmer musicians, and distinctive regional cuisine such as Pursat/Battambang oranges and nem.',
        km: 'ល្បីល្បាញដោយសិល្បៈសៀកហ្វារពន្លឺសិល្បៈ គំនូរ តន្ត្រីបុរាណ-សម័យ និងក្រូចពោធិ៍សាត់បាត់ដំបង។',
      },
      traditions: [
        { en: 'Contemporary Khmer circus & visual arts schools', km: 'សាលាសៀក និងវិចិត្រសិល្បៈខ្មែរ' },
        { en: 'Traditional rice-paper & bamboo sticky rice (kralan) making', km: 'សិប្បកម្មនំបញ្ចុក សំបកណែម និងក្រឡាន' },
      ],
      milestones: [
        { period: '11th c. CE', event: { en: 'Construction of Wat Ek Phnom & Phnom Banan temples', km: 'ការសាងសង់ប្រាសាទវត្តឯកភ្នំ និងភ្នំបាណន់' } },
        { period: '1907', event: { en: 'Battambang retroceded to Cambodia under the Franco-Siamese treaty', km: 'ខេត្តបាត់ដំបងត្រូវបានប្រគល់មកកម្ពុជាវិញ' } },
      ],
    },
    economy: {
      summary: {
        en: 'Leading producer of Cambodian fragrant rice, citrus, cassava, and agricultural processing, alongside growing heritage and arts tourism.',
        km: 'ជាខេត្តនាំមុខគេក្នុងផលិតកម្មស្រូវក្រអូប ដំណាំហូបផ្លែ ដំឡូងមី និងទេសចរណ៍វប្បធម៌។',
      },
      keyProducts: [
        { en: 'Phka Rumduol fragrant rice', km: 'អង្ករផ្ការំដួល' },
        { en: 'Battambang oranges & tropical fruits', km: 'ក្រូចពោធិ៍សាត់បាត់ដំបង និងផ្លែឈើ' },
        { en: 'Rice paper, dried fish & fermented delicacies', km: 'សំបកណែម ត្រីងៀត និងណែមបាត់ដំបង' },
      ],
      sectors: [
        { en: 'Agriculture & Agro-processing', km: 'កសិកម្ម និងកែច្នៃកសិផល' },
        { en: 'Arts & Heritage Tourism', km: 'សិល្បៈ និងទេសចរណ៍បេតិកភណ្ឌ' },
      ],
      transport: {
        en: 'Linked via National Road 5, the Northern Railway line, and seasonal Sangkae River routes to Siem Reap.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៥ ផ្លូវដែកភាគខាងជើង និងផ្លូវទឹកស្ទឹងសង្កែ។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
  {
    id: 'banteay-meanchey',
    name: { en: 'Banteay Meanchey', km: 'បន្ទាយមានជ័យ' },
    isoCode: 'KH-1',
    capital: { en: 'Serei Saophoan', km: 'សិរីសោភ័ណ' },
    region: 'tonle-sap',
    isCapitalMunicipality: false,
    ...g('banteay-meanchey'),
    areaKm2: 6679,
    population: { total: 898484, year: 2024, sourceType: 'official-survey', census2019: 861883 },
    populationDensity: 134.5,
    overview: {
      en: 'Located in northwestern Cambodia along the Thai border, Banteay Meanchey combines expansive agricultural plains, the major cross-border trade gateway of Poipet, and the vast 12th-century Angkorian monastic complex of Banteay Chhmar.',
      km: 'ស្ថិតនៅភាគពាយ័ព្យកម្ពុជាជាប់ព្រំដែនថៃ ខេត្តបន្ទាយមានជ័យមានវាលទំនាបកសិកម្មធំទូលាយ ច្រកព្រំដែនពាណិជ្ជកម្មប៉ោយប៉ែត និងប្រាសាទបន្ទាយឆ្មារដ៏មហិមា។',
    },
    geography: {
      terrain: {
        en: 'Predominantly flat northwestern plains with low rocky hills near Serei Saophoan and rising uplands toward the northern border.',
        km: 'វាលទំនាបភាគពាយ័ព្យ អមដោយភ្នំថ្មទាបៗក្បែរក្រុងសិរីសោភ័ណ។',
      },
      mountains: ['Phnom Svay', 'Phnom Kang Va', 'Phnom Bak'],
      rivers: ['Mongkol Borei River', 'Sisophon River'],
      lakes: ['Trapeang Thma Reservoir (Sarus Crane Reserve)'],
      climate: {
        en: 'Tropical monsoon with distinct dry season and pronounced seasonal flooding in lowland paddies.',
        km: 'អាកាសធាតុត្រូពិកមូសុង មានរដូវប្រាំងច្បាស់លាស់។',
      },
      naturalResources: {
        en: 'Arable plains, wetland bird sanctuaries (Trapeang Thma), and quarry stone.',
        km: 'ដីកសិកម្ម តំបន់អភិរក្សសត្វក្រៀលត្រពាំងថ្ម និងធនធានថ្ម។',
      },
      neighbors: ['oddar-meanchey', 'siem-reap', 'battambang'],
    },
    historyAndCulture: {
      summary: {
        en: 'A vital northwestern corridor of the Angkorian Empire along the royal road to Phimai, anchored by Jayavarman VII’s massive temple-city of Banteay Chhmar (UNESCO Tentative List) and Banteay Top.',
        km: 'ជាច្រកយុទ្ធសាស្ត្រភាគពាយ័ព្យនៃអាណាចក្រអង្គរ ដែលមានប្រាសាទបន្ទាយឆ្មារ និងប្រាសាទបន្ទាយទ័ព។',
      },
      culturalIdentity: {
        en: 'Rich Khmer rural heritage, community-based temple preservation at Banteay Chhmar, and traditional silk weaving.',
        km: 'មរតកវប្បធម៌ជនបទខ្មែរ ការអភិរក្សប្រាសាទបន្ទាយឆ្មារដោយសហគមន៍ និងសិប្បកម្មតម្បាញ។',
      },
      traditions: [
        { en: 'Community-based heritage stewardship at Banteay Chhmar', km: 'ការអភិរក្សបេតិកភណ្ឌសហគមន៍បន្ទាយឆ្មារ' },
        { en: 'Silk weaving & rice-harvest ceremonies', km: 'តម្បាញសូត្រ និងពិធីបុណ្យប្រមូលផលស្រូវ' },
      ],
      milestones: [
        { period: 'Late 12th c.', event: { en: 'Jayavarman VII builds Banteay Chhmar & surrounding baray', km: 'ព្រះបាទជ័យវរ្ម័នទី៧ កសាងប្រាសាទបន្ទាយឆ្មារ' } },
        { period: '1988', event: { en: 'Banteay Meanchey established as a separate province from Battambang', km: 'បង្កើតជាខេត្តបន្ទាយមានជ័យដោយឡែកពីបាត់ដំបង' } },
      ],
    },
    economy: {
      summary: {
        en: 'Driven by cross-border commerce and special economic zones at Poipet alongside large-scale rice and cassava cultivation.',
        km: 'ពឹងផ្អែកលើពាណិជ្ជកម្មឆ្លងដែន តំបន់សេដ្ឋកិច្ចពិសេសប៉ោយប៉ែត និងកសិកម្មស្រូវ-ដំឡូងមី។',
      },
      keyProducts: [
        { en: 'Rice & cassava', km: 'ស្រូវ និងដំឡូងមី' },
        { en: 'Cross-border logistics & light manufacturing', km: 'ភស្តុភារកម្មឆ្លងដែន និងឧស្សាហកម្មស្រាល' },
      ],
      sectors: [
        { en: 'Border Trade & Logistics', km: 'ពាណិជ្ជកម្មព្រំដែន និងភស្តុភារកម្ម' },
        { en: 'Agriculture', km: 'កសិកម្ម' },
      ],
      transport: {
        en: 'Junction of National Roads 5 and 6 and the western terminus of Cambodia’s Northern Railway at Poipet.',
        km: 'ចំណុចប្រសព្វផ្លូវជាតិលេខ ៥ និងលេខ ៦ និងស្ថានីយផ្លូវដែកប៉ោយប៉ែត។',
      },
    },
    sourceIds: ['nis-cips-2024', 'unesco-tentative-kh', 'geoboundaries-khm'],
  },
  {
    id: 'kampong-cham',
    name: { en: 'Kampong Cham', km: 'កំពង់ចាម' },
    isoCode: 'KH-3',
    capital: { en: 'Kampong Cham', km: 'កំពង់ចាម' },
    region: 'plains',
    isCapitalMunicipality: false,
    ...g('kampong-cham'),
    areaKm2: 4549,
    population: { total: 1062914, year: 2024, sourceType: 'official-survey', census2019: 899791 },
    populationDensity: 233.7,
    overview: {
      en: 'Straddling the western banks and islands of the middle Mekong River, Kampong Cham is renowned for fertile basaltic red soils, rubber plantations, seasonal bamboo bridge traditions to Koh Pen island, and the Angkorian temple of Wat Nokor.',
      km: 'ស្ថិតនៅតាមដងទន្លេមេគង្គ ខេត្តកំពង់ចាមល្បីល្បាញដោយដីក្រហមមានជីជាតិ ចម្ការកៅស៊ូ ស្ពានឫស្សីកោះប៉ែន និងប្រាសាទវត្តនគរបាជ័យ។',
    },
    geography: {
      terrain: {
        en: 'Fertile Mekong floodplains, river islands (Koh Pen, Koh Sotin), and volcanic basalt plateaus.',
        km: 'វាលទំនាបល្បាប់ទន្លេមេគង្គ កោះតាមដងទន្លេ (កោះប៉ែន កោះសូទិន) និងខ្ពង់រាបដីក្រហម។',
      },
      mountains: ['Phnom Pros', 'Phnom Srei', 'Phnom Hanchey'],
      rivers: ['Mekong River'],
      lakes: ['Boeung Khtum'],
      climate: {
        en: 'Humid tropical monsoon moderated by the Mekong River corridor.',
        km: 'អាកាសធាតុត្រូពិកមូសុង មានសំណើមល្អតាមដងទន្លេមេគង្គ។',
      },
      naturalResources: {
        en: 'Rich volcanic red soils, river fisheries, basalt stone.',
        km: 'ដីក្រហមមានជីជាតិ ធនធានត្រីទន្លេមេគង្គ និងថ្មបាសាល់។',
      },
      neighbors: ['kampong-thom', 'kratie', 'tboung-khmum', 'prey-veng', 'kandal', 'kampong-chhnang'],
    },
    historyAndCulture: {
      summary: {
        en: 'Home to Chenla-era hilltop shrines at Phnom Hanchey and the 12th-century sandstone-and-laterite sanctuary of Wat Nokor Bachey, Kampong Cham has long been a cultural crossroads of Khmer and Cham river communities.',
        km: 'មានប្រាសាទបុរាណភ្នំហាន់ជ័យសម័យចេនឡា និងប្រាសាទវត្តនគរបាជ័យសម័យអង្គរ ជាទឹកដីប្រសព្វវប្បធម៌ខ្មែរ និងចាមតាមដងទន្លេ។',
      },
      culturalIdentity: {
        en: 'Famed for its iconic annual dry-season Koh Pen bamboo bridge, riverside pagodas, and Mekong island weaving.',
        km: 'ល្បីល្បាញដោយស្ពានឫស្សីកោះប៉ែននៅរដូវប្រាំង វត្តអារាមតាមដងទន្លេ និងសិប្បកម្មកោះ។',
      },
      traditions: [
        { en: 'Annual dry-season bamboo bridge construction at Koh Pen', km: 'ការសាងសង់ស្ពានឫស្សីកោះប៉ែនប្រចាំឆ្នាំ' },
        { en: 'Mekong riverboat racing & pagoda ceremonies', km: 'ការប្រណាំងទូកតាមដងទន្លេមេគង្គ' },
      ],
      milestones: [
        { period: '7th–12th c.', event: { en: 'Construction of Phnom Hanchey & Wat Nokor Bachey', km: 'ការសាងសង់ប្រាសាទភ្នំហាន់ជ័យ និងវត្តនគរបាជ័យ' } },
        { period: '2013', event: { en: 'Eastern districts separated to form Tboung Khmum province', km: 'បំបែកស្រុកភាគខាងកើតបង្កើតជាខេត្តត្បូងឃ្មុំ' } },
      ],
    },
    economy: {
      summary: {
        en: 'Major agricultural center for rubber, tobacco, soybeans, cashews, and rice, linked to eastern Cambodia via the Kizuna Mekong bridge.',
        km: 'មជ្ឈមណ្ឌលកសិកម្មសំខាន់សម្រាប់កៅស៊ូ ថ្នាំជក់ សណ្តែក ស្វាយចន្ទី និងស្រូវ។',
      },
      keyProducts: [
        { en: 'Natural rubber & cashew nuts', km: 'កៅស៊ូធម្មជាតិ និងគ្រាប់ស្វាយចន្ទី' },
        { en: 'Riverbank tobacco, sesame & rice', km: 'ថ្នាំជក់ ល្ង និងស្រូវ' },
      ],
      sectors: [
        { en: 'Plantation & Riverine Agriculture', km: 'កសិកម្មចម្ការ និងដងទន្លេ' },
        { en: 'Trade & River Logistics', km: 'ពាណិជ្ជកម្ម និងដឹកជញ្ជូន' },
      ],
      transport: {
        en: 'Connected by National Roads 6 and 7 and the Kizuna Bridge spanning the Mekong.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៦ លេខ ៧ និងស្ពានគីហ្ស៊ូណាឆ្លងទន្លេមេគង្គ។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
  {
    id: 'kampong-chhnang',
    name: { en: 'Kampong Chhnang', km: 'កំពង់ឆ្នាំង' },
    isoCode: 'KH-4',
    capital: { en: 'Kampong Chhnang', km: 'កំពង់ឆ្នាំង' },
    region: 'tonle-sap',
    isCapitalMunicipality: false,
    ...g('kampong-chhnang'),
    areaKm2: 5521,
    population: { total: 604895, year: 2024, sourceType: 'official-survey', census2019: 527027 },
    populationDensity: 109.6,
    overview: {
      en: 'Literally meaning “Port of Pottery,” Kampong Chhnang lies along the southern reach of the Tonle Sap River and is celebrated across Cambodia for traditional hand-molded terracotta ceramics, floating river villages, and palm-sugar landscapes.',
      km: 'ខេត្តកំពង់ឆ្នាំងស្ថិតនៅតាមដងទន្លេសាបភាគខាងត្បូង ល្បីល្បាញទូទាំងប្រទេសដោយសិប្បកម្មស្មូនឆ្នាំងដីប្រពៃណី ភូមិបណ្តែតទឹក និងដើមត្នោត។',
    },
    geography: {
      terrain: {
        en: 'Alluvial wetlands along the Tonle Sap River rising westward toward granite hills and the foothills of the Cardamom range.',
        km: 'តំបន់ដីសើមតាមទន្លេសាប និងភ្នំថ្មក្រានីតភាគខាងលិចជាប់ជើងភ្នំក្រវាញ។',
      },
      mountains: ['Phnom Krang Romeas', 'Phnom Neang Kang Rey', 'Phnom Touk Meas'],
      rivers: ['Tonle Sap River', 'Boribo River'],
      lakes: ['Tonle Sap (southern basin)'],
      climate: {
        en: 'Tropical monsoon governed by the seasonal pulse of the Tonle Sap River.',
        km: 'អាកាសធាតុត្រូពិកមូសុង ផ្សារភ្ជាប់នឹងរបបទឹកទន្លេសាប។',
      },
      naturalResources: {
        en: 'Fine pottery clay deposits, freshwater fisheries, granite, and sugar palms.',
        km: 'ដីឥដ្ឋសម្រាប់ស្មូនឆ្នាំង ជលផលទឹកសាប ថ្មក្រានីត និងដើមត្នោត។',
      },
      neighbors: ['kampong-thom', 'kampong-cham', 'kandal', 'kampong-speu', 'pursat'],
    },
    historyAndCulture: {
      summary: {
        en: 'Adjacent to the 16th-century royal capital of Longvek, Kampong Chhnang preserves centuries-old Khmer earthenware techniques passed down across families in Ondong Rossey and neighboring pottery villages.',
        km: 'ស្ថិតជិតរាជធានីបុរាណលង្វែកសតវត្សទី១៦ ខេត្តកំពង់ឆ្នាំងរក្សាបាននូវបច្ចេកទេសស្មូនឆ្នាំងដីបុរាណខ្មែររាប់រយឆ្នាំ។',
      },
      culturalIdentity: {
        en: 'Defined by traditional Khmer pottery, stilted and floating fishing communities, and folklore around Phnom Neang Kang Rey.',
        km: 'ល្បីល្បាញដោយសិប្បកម្មស្មូនឆ្នាំងដី ជីវភាពភូមិបណ្តែតទឹក និងរឿងព្រេងភ្នំនាងកង្រី។',
      },
      traditions: [
        { en: 'Hand-coiled Khmer terracotta pottery (Ondong Rossey)', km: 'សិប្បកម្មស្មូនឆ្នាំងដីប្រពៃណីអណ្តូងឫស្សី' },
        { en: 'Palm sugar harvesting & freshwater fishing', km: 'ការឡើងត្នោត និងនេសាទទឹកសាប' },
      ],
      milestones: [
        { period: '16th c.', event: { en: 'Longvek era royal capital in southern Kampong Chhnang', km: 'សម័យរាជធានីលង្វែកនៅភាគខាងត្បូងខេត្ត' } },
      ],
    },
    economy: {
      summary: {
        en: 'Anchored by rice cultivation, inland fisheries, traditional ceramics, palm sugar, and emerging industrial parks along National Road 5.',
        km: 'ពឹងផ្អែកលើស្រូវ ជលផលទឹកសាប សិប្បកម្មឆ្នាំងដី ស្ករត្នោត និងឧស្សាហកម្មតាមផ្លូវជាតិលេខ ៥។',
      },
      keyProducts: [
        { en: 'Terracotta cooking pots & ceramic vessels', km: 'ឆ្នាំងដី និងក្អមក្រឡប្រពៃណី' },
        { en: 'Smoked freshwater fish & palm sugar', km: 'ត្រីឆ្អើរ និងស្ករត្នោត' },
      ],
      sectors: [
        { en: 'Agriculture & Inland Fisheries', km: 'កសិកម្ម និងជលផល' },
        { en: 'Traditional Ceramics & Crafts', km: 'សិប្បកម្មស្មូនឆ្នាំង' },
      ],
      transport: {
        en: 'Traversed by National Road 5, Northern Railway, and Tonle Sap river barges.',
        km: 'ឆ្លងកាត់ដោយផ្លូវជាតិលេខ ៥ ផ្លូវដែក និងផ្លូវទឹកទន្លេសាប។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
  {
    id: 'kampong-speu',
    name: { en: 'Kampong Speu', km: 'កំពង់ស្ពឺ' },
    isoCode: 'KH-5',
    capital: { en: 'Chbar Mon', km: 'ច្បារមន' },
    region: 'plateau-mountain',
    isCapitalMunicipality: false,
    ...g('kampong-speu'),
    areaKm2: 7017,
    population: { total: 924175, year: 2024, sourceType: 'official-survey', census2019: 877523 },
    populationDensity: 131.7,
    overview: {
      en: 'Bridging the central plains west of Phnom Penh and the rugged eastern Cardamom massif, Kampong Speu is home to Cambodia’s highest peak—Phnom Aural (1,813 m)—pine-forested Kirirom National Park, and Cambodia’s most celebrated palm sugar.',
      km: 'ភ្ជាប់ពីវាលទំនាបកណ្ដាលទៅជួរភ្នំក្រវាញ ខេត្តកំពង់ស្ពឺមានកំពូលភ្នំខ្ពស់ជាងគេនៅកម្ពុជាគឺភ្នំឱរ៉ាល់ (១,៨១៣ ម៉ែត្រ) ឧទ្យានជាតិគិរីរម្យ និងស្ករត្នោតដ៏ល្បីល្បាញ។',
    },
    geography: {
      terrain: {
        en: 'Transitional landscape rising from eastern rice-and-palm plains to the Kirirom plateau (700 m) and the granite peak of Phnom Aural (1,813 m).',
        km: 'ដីទំនាបដើមត្នោតនៅភាគខាងកើត ឡើងទៅខ្ពង់រាបគិរីរម្យ (៧០០ ម៉ែត្រ) និងកំពូលភ្នំឱរ៉ាល់ (១,៨១៣ ម៉ែត្រ)។',
      },
      mountains: ['Phnom Aural (1,813 m — highest peak in Cambodia)', 'Kirirom Plateau', 'Phnom Srong'],
      rivers: ['Prek Tnaot River'],
      lakes: ['Chambok mountain streams & reservoirs'],
      climate: {
        en: 'Warm dry plains in the east contrasting with cool pine-forest microclimates across Kirirom and Phnom Aural.',
        km: 'អាកាសធាតុក្តៅស្ងួតនៅវាលទំនាប និងត្រជាក់ស្រួលនៅលើខ្ពង់រាបគិរីរម្យ និងភ្នំឱរ៉ាល់។',
      },
      naturalResources: {
        en: 'Protected upland evergreen & pine forests, Geographical Indication (GI) sugar palms, mineral springs.',
        km: 'ព្រៃស្រល់ និងព្រៃស្រោងអភិរក្ស ដើមត្នោតស្ករ GI និងប្រភពទឹកភ្នំ។',
      },
      neighbors: ['kampong-chhnang', 'kandal', 'takeo', 'kampot', 'preah-sihanouk', 'koh-kong', 'pursat'],
    },
    historyAndCulture: {
      summary: {
        en: 'Strategically situated along the historic western corridor linking Phnom Penh to the coast, Kampong Speu developed Kirirom as a highland retreat in the mid-20th century and preserves ancient Suoy indigenous communities around Phnom Aural.',
        km: 'ស្ថិតតាមច្រកផ្លូវយុទ្ធសាស្ត្រទៅសមុទ្រ ខេត្តកំពង់ស្ពឺមានរមណីយដ្ឋានគិរីរម្យ និងសហគមន៍ជនជាតិដើមភាគតិចសួយជុំវិញភ្នំឱរ៉ាល់។',
      },
      culturalIdentity: {
        en: 'Celebrated for Geographical Indication (GI) Kampong Speu Palm Sugar, eco-tourism at Chambok, and mountain heritage.',
        km: 'ល្បីល្បាញដោយស្ករត្នោតកំពង់ស្ពឺសម្គាល់ភូមិសាស្ត្រ (GI) និងអេកូទេសចរណ៍ចំបក់។',
      },
      traditions: [
        { en: 'Geographical Indication (GI) Kampong Speu palm sugar production', km: 'ការផលិតស្ករត្នោតសម្គាល់ភូមិសាស្ត្រកំពង់ស្ពឺ' },
        { en: 'Community eco-tourism at Chambok waterfalls', km: 'អេកូទេសចរណ៍សហគមន៍ចំបក់' },
      ],
      milestones: [
        { period: '1993', event: { en: 'Kirirom National Park and Phnom Aural Wildlife Sanctuary designated', km: 'ប្រកាសបង្កើតឧទ្យានជាតិគិរីរម្យ និងដែនជម្រកសត្វព្រៃភ្នំឱរ៉ាល់' } },
        { period: '2010', event: { en: 'Kampong Speu Palm Sugar registered as Geographical Indication (GI)', km: 'ស្ករត្នោតកំពង់ស្ពឺទទួលស្គាល់ជាផលិតផលសម្គាល់ភូមិសាស្ត្រ (GI)' } },
      ],
    },
    economy: {
      summary: {
        en: 'Rapidly growing manufacturing corridor along National Road 4 paired with GI palm sugar, mango plantations, and highland eco-tourism.',
        km: 'ជាច្រកឧស្សាហកម្មរីកចម្រើនតាមផ្លូវជាតិលេខ ៤ រួមជាមួយស្ករត្នោត GI ចម្ការស្វាយ និងអេកូទេសចរណ៍។',
      },
      keyProducts: [
        { en: 'GI Kampong Speu Palm Sugar', km: 'ស្ករត្នោតកំពង់ស្ពឺ (GI)' },
        { en: 'Keo Romeat mangoes & sugarcane', km: 'ស្វាយកែវរមៀត និងអំពៅ' },
      ],
      sectors: [
        { en: 'Manufacturing & Logistics', km: 'ឧស្សាហកម្ម និងភស្តុភារកម្ម' },
        { en: 'Specialty Agriculture & Eco-tourism', km: 'កសិកម្មពិសេស និងអេកូទេសចរណ៍' },
      ],
      transport: {
        en: 'National Road 4 and the Phnom Penh–Sihanoukville Expressway traverse the province.',
        km: 'ផ្លូវជាតិលេខ ៤ និងផ្លូវល្បឿនលឿនភ្នំពេញ-ព្រះសីហនុឆ្លងកាត់ខេត្ត។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'kampong-thom',
    name: { en: 'Kampong Thom', km: 'កំពង់ធំ' },
    isoCode: 'KH-6',
    capital: { en: 'Stung Saen', km: 'ស្ទឹងសែន' },
    region: 'tonle-sap',
    isCapitalMunicipality: false,
    ...g('kampong-thom'),
    areaKm2: 13814,
    population: { total: 807254, year: 2024, sourceType: 'official-survey', census2019: 681549 },
    populationDensity: 58.4,
    overview: {
      en: 'Cambodia’s second-largest province by land area lies at the geographic heart of the nation. Along the Stung Sen River stand the 7th-century brick towers of Sambor Prei Kuk—ancient Ishanapura, capital of Chenla and a UNESCO World Heritage Site.',
      km: 'ជាខេត្តធំជាងគេទីពីររបស់កម្ពុជា ខេត្តកំពង់ធំស្ថិតនៅចំកណ្ដាលប្រទេស និងជាទីតាំងនៃប្រាសាទសំបូរព្រៃគុក (អតីតរាជធានីឦសានបុរៈសម័យចេនឡា) ដែលជាបេតិកភណ្ឌពិភពលោក UNESCO។',
    },
    geography: {
      terrain: {
        en: 'Spans eastern shore flooded forests of Tonle Sap, central Stung Sen alluvial rice plains, and northern dry dipterocarp woodlands of Prey Lang.',
        km: 'លាតសន្ធឹងពីព្រៃលិចទឹកទន្លេសាប វាលទំនាបស្ទឹងសែន ដល់ព្រៃឡង់ភាគខាងជើង។',
      },
      mountains: ['Phnom Santuk (207 m)'],
      rivers: ['Stung Sen River', 'Stung Chinit'],
      lakes: ['Tonle Sap (eastern basin)', 'Boeung Chhmar Ramsar Wetland'],
      climate: {
        en: 'Tropical monsoon with rich wet-season river recharge across the Stung Sen basin.',
        km: 'អាកាសធាតុត្រូពិកមូសុង មានរបបទឹកស្ទឹងសែនសម្បូរបែប។',
      },
      naturalResources: {
        en: 'Prey Lang lowland evergreen forest, Boeung Chhmar wetland biodiversity, cashew and rubber lands.',
        km: 'ព្រៃឡង់ តំបន់ដីសើមបឹងឆ្មារ និងដីកសិកម្មស្វាយចន្ទី-កៅស៊ូ។',
      },
      neighbors: ['siem-reap', 'preah-vihear', 'stung-treng', 'kratie', 'kampong-cham', 'kampong-chhnang'],
    },
    historyAndCulture: {
      summary: {
        en: 'Capital of the Chenla polity in the 6th–7th centuries CE under King Ishanavarman I, whose octagonal brick temples at Sambor Prei Kuk established architectural canons later inherited by Angkor.',
        km: 'ជារាជធានីឦសានបុរៈនៃសម័យចេនឡាក្នុងសតវត្សទី៦–៧ ក្រោមរាជ្យព្រះបាទឦសានវរ្ម័នទី១។',
      },
      culturalIdentity: {
        en: 'Deeply rooted in pre-Angkorian heritage, sacred pilgrimage traditions at Phnom Santuk, and Kui indigenous forestry heritage.',
        km: 'សម្បូរដោយមរតកមុនសម័យអង្គរ ទីសក្ការៈភ្នំសន្ទុក និងវប្បធម៌ជនជាតិដើមភាគតិចកួយ។',
      },
      traditions: [
        { en: 'Pilgrimage ascents to the reclining Buddha shrines of Phnom Santuk', km: 'ការឡើងភ្នំសន្ទុកគោរពបូជាព្រះពុទ្ធចូលនិព្វាន' },
        { en: 'Traditional stone carving & bamboo basketry', km: 'ចម្លាក់ថ្ម និងសិប្បកម្មត្បាញឫស្សី' },
      ],
      milestones: [
        { period: 'c. 616–637 CE', event: { en: 'Ishanavarman I builds Ishanapura (Sambor Prei Kuk)', km: 'ព្រះបាទឦសានវរ្ម័នទី១ កសាងរាជធានីឦសានបុរៈ (សំបូរព្រៃគុក)' } },
        { period: '2017', event: { en: 'Temple Zone of Sambor Prei Kuk inscribed as UNESCO World Heritage Site', km: 'ប្រាសាទសំបូរព្រៃគុកត្រូវបានចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO' } },
      ],
    },
    economy: {
      summary: {
        en: 'Major producer of cashew nuts, rice, rubber, and inland fish, with rising archaeological tourism centered on Sambor Prei Kuk.',
        km: 'ជាខេត្តផលិតគ្រាប់ស្វាយចន្ទីដ៏ធំ រួមជាមួយស្រូវ កៅស៊ូ ជលផល និងទេសចរណ៍ប្រវត្តិសាស្ត្រ។',
      },
      keyProducts: [
        { en: 'Cashew nuts (leading national producer)', km: 'គ្រាប់ស្វាយចន្ទី' },
        { en: 'Rice, rubber & Tonle Sap fisheries', km: 'ស្រូវ កៅស៊ូ និងជលផលទន្លេសាប' },
      ],
      sectors: [
        { en: 'Agriculture & Cashew Processing', km: 'កសិកម្ម និងស្វាយចន្ទី' },
        { en: 'World Heritage Tourism', km: 'ទេសចរណ៍បេតិកភណ្ឌពិភពលោក' },
      ],
      transport: {
        en: 'Midway hub along National Road 6 connecting Phnom Penh and Siem Reap.',
        km: 'ស្ថិតនៅពាក់កណ្ដាលផ្លូវជាតិលេខ ៦ រវាងភ្នំពេញ និងសៀមរាប។',
      },
    },
    sourceIds: ['nis-cips-2024', 'unesco-sambor', 'geoboundaries-khm'],
  },
  {
    id: 'kampot',
    name: { en: 'Kampot', km: 'កំពត' },
    isoCode: 'KH-7',
    capital: { en: 'Kampot', km: 'កំពត' },
    region: 'coastal',
    isCapitalMunicipality: false,
    ...g('kampot'),
    areaKm2: 4873,
    population: { total: 682987, year: 2024, sourceType: 'official-survey', census2019: 593829 },
    populationDensity: 140.2,
    overview: {
      en: 'Nestled between the mist-draped Elephant (Dâmrei) Mountains and the Gulf of Thailand, Kampot is celebrated worldwide for its Geographical Indication Kampot Pepper, coastal salt pans, limestone cave shrines, and Bokor National Park.',
      km: 'ស្ថិតនៅចន្លោះជួរភ្នំដំរី និងឈូងសមុទ្រថៃ ខេត្តកំពតល្បីល្បាញទូទាំងពិភពលោកដោយម្រេចកំពត (GI) ស្រែអំបិល ប្រាសាទល្អាងភ្នំ និងឧទ្យានជាតិភ្នំបូកគោ។',
    },
    geography: {
      terrain: {
        en: 'Coastal lowlands, tidal estuaries, limestone karst towers (Phnom Chhngok, Phnom Sorsia), and the steep 1,081 m escarpment of Bokor Mountain.',
        km: 'វាលទំនាបឆ្នេរសមុទ្រ ភ្នំថ្មកំបោរ និងជួរភ្នំបូកគោដែលមានកម្ពស់ ១,០៨១ ម៉ែត្រ។',
      },
      mountains: ['Bokor Mountain (1,081 m)', 'Dâmrei (Elephant) Mountains', 'Phnom Chhngok'],
      rivers: ['Preaek Tuek Chhu (Kampot River)'],
      lakes: ['Teuk Chhou rapids & coastal lagoons'],
      climate: {
        en: 'High coastal rainfall from the southwest monsoon feeding lush rainforests on Bokor and mineral-rich soils for pepper.',
        km: 'មានភ្លៀងធ្លាក់ច្រើនតាមតំបន់ឆ្នេរ អំណោយផលដល់ព្រៃឈើភ្នំបូកគោ និងដំណាំម្រេច-ទុរេន។',
      },
      naturalResources: {
        en: 'Marine salt beds, limestone, coastal mangroves, upland rainforests, and fertile pepper soils.',
        km: 'ស្រែអំបិលសមុទ្រ ថ្មកំបោរ ព្រៃកោងកាង និងដីម្រេចមានជីជាតិ។',
      },
      neighbors: ['koh-kong', 'kampong-speu', 'takeo', 'kep', 'preah-sihanouk'],
    },
    historyAndCulture: {
      summary: {
        en: 'Active since the Funan and Chenla periods (evidenced by the 7th-century brick cave shrine at Phnom Chhngok), Kampot served as Cambodia’s chief seaport in the 19th century before the founding of Sihanoukville.',
        km: 'មានប្រវត្តិតាំងពីសម័យហ្វូណន-ចេនឡាតាមរយៈប្រាសាទល្អាងភ្នំឈ្ងោក ហើយធ្លាប់ជាកំពង់ផែសមុទ្រសំខាន់របស់កម្ពុជានៅសតវត្សទី១៩។',
      },
      culturalIdentity: {
        en: 'Recognized globally for Kampot Pepper (Cambodia’s first Protected Geographical Indication), durian orchards, French-era riverside architecture, and salt-farming heritage.',
        km: 'ល្បីល្បាញដោយម្រេចកំពត ទុរេនកំពត ស្ថាបត្យកម្មចាស់តាមដងព្រែក និងប្រពៃណីធ្វើស្រែអំបិល។',
      },
      traditions: [
        { en: 'Organic hand-harvested Kampot Pepper cultivation', km: 'ការដាំដុះម្រេចកំពតតាមបែបប្រពៃណី' },
        { en: 'Dry-season solar sea-salt harvesting', km: 'ការប្រមូលផលអំបិលសមុទ្រនៅរដូវប្រាំង' },
      ],
      milestones: [
        { period: '7th c. CE', event: { en: 'Brick Shiva temple built inside Phnom Chhngok limestone cavern', km: 'កសាងប្រាសាទឥដ្ឋក្នុងល្អាងភ្នំឈ្ងោក' } },
        { period: '1925', event: { en: 'Bokor Hill Station inaugurated atop the Elephant Mountains', km: 'សម្ពោធស្ថានីយភ្នំបូកគោ' } },
        { period: '2010', event: { en: 'Kampot Pepper receives Geographical Indication (GI) protection', km: 'ម្រេចកំពតទទួលបានការការពារសម្គាល់ភូមិសាស្ត្រ (GI)' } },
      ],
    },
    economy: {
      summary: {
        en: 'Powered by export-grade GI Kampot pepper, durian, marine salt, cement manufacturing, deep-sea tourism port development, and nature tourism.',
        km: 'ពឹងផ្អែកលើម្រេចកំពត ទុរេន អំបិលសមុទ្រ ឧស្សាហកម្មស៊ីម៉ងត៍ និងទេសចរណ៍ធម្មជាតិ។',
      },
      keyProducts: [
        { en: 'GI Kampot Pepper (black, red, white)', km: 'ម្រេចកំពត (GI)' },
        { en: 'Kampot Durian & sea salt', km: 'ទុរេនកំពត និងអំបិលសមុទ្រ' },
      ],
      sectors: [
        { en: 'Specialty Agriculture & Salt', km: 'កសិកម្មពិសេស និងអំបិល' },
        { en: 'Coastal & Highland Tourism', km: 'ទេសចរណ៍ឆ្នេរ និងភ្នំ' },
      ],
      transport: {
        en: 'Served by National Road 3, the Southern Railway, and the Kampot International Tourism Port.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៣ ផ្លូវដែកភាគខាងត្បូង និងកំពង់ផែទេសចរណ៍អន្តរជាតិកំពត។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'kandal',
    name: { en: 'Kandal', km: 'កណ្ដាល' },
    isoCode: 'KH-8',
    capital: { en: 'Ta Khmau', km: 'តាខ្មៅ' },
    region: 'plains',
    isCapitalMunicipality: false,
    ...g('kandal'),
    areaKm2: 3179,
    population: { total: 1352198, year: 2024, sourceType: 'official-survey', census2019: 1201581 },
    populationDensity: 425.4,
    overview: {
      en: 'Completely encircling Phnom Penh, Kandal is Cambodia’s second most populous administrative division, defined by fertile river islands (Koh Dach), historic pagodas, and the former royal capital of Oudong.',
      km: 'ហ៊ុមព័ទ្ធជុំវិញរាជធានីភ្នំពេញ ខេត្តកណ្ដាលជាខេត្តដែលមានប្រជាជនច្រើនជាងគេទីពីរ ល្បីល្បាញដោយកោះតម្បាញសូត្រ (កោះដាច់) និងអតីតរាជធានីឧត្តុង្គ។',
    },
    geography: {
      terrain: {
        en: 'Lowland river-delta terrain shaped by the Mekong, Bassac, and Tonle Sap rivers, with the twin stupa hills of Oudong to the northwest.',
        km: 'វាលទំនាបល្បាប់ទន្លេមេគង្គ បាសាក់ និងទន្លេសាប ព្រមទាំងភ្នំឧត្តុង្គនៅភាគពាយ័ព្យ។',
      },
      mountains: ['Phnom Oudong', 'Phnom Prasith'],
      rivers: ['Mekong River', 'Bassac River', 'Tonle Sap River'],
      lakes: ['Floodplain wetlands & oxbow lakes'],
      climate: {
        en: 'Tropical monsoon with fertile seasonal silt renewal across riverbank agricultural lands.',
        km: 'អាកាសធាតុត្រូពិកមូសុង មានដីល្បាប់មានជីជាតិជារៀងរាល់ឆ្នាំ។',
      },
      naturalResources: {
        en: 'Alluvial river soils, freshwater fish, traditional silk-weaving river islands.',
        km: 'ដីល្បាប់តាមដងទន្លេ ធនធានត្រី និងសិប្បកម្មកោះ។',
      },
      neighbors: ['phnom-penh', 'kampong-chhnang', 'kampong-cham', 'prey-veng', 'takeo', 'kampong-speu'],
    },
    historyAndCulture: {
      summary: {
        en: 'Oudong served as Cambodia’s royal capital from 1618 to 1866 and remains a revered Buddhist pilgrimage hill lined with royal stupas. Along the Mekong, villages on Koh Dach maintain centuries-old Khmer ikat silk weaving.',
        km: 'ភ្នំឧត្តុង្គធ្លាប់ជារាជធានីកម្ពុជាពីឆ្នាំ ១៦១៨ ដល់ ១៨៦៦ ហើយកោះដាច់រក្សាបាននូវប្រពៃណីតម្បាញសូត្រហូលផាមួងខ្មែរ។',
      },
      culturalIdentity: {
        en: 'Closely tied to royal monastic heritage, traditional Khmer silk weaving, silversmithing at Kampong Luong, and agricultural villages supplying the capital.',
        km: 'ផ្សារភ្ជាប់នឹងប្រវត្តិរាជវង្ស តម្បាញសូត្រកោះដាច់ និងសិប្បកម្មប្រាក់កំពង់ហ្លួង។',
      },
      traditions: [
        { en: 'Hol & Phamoung handloom silk weaving on Koh Dach', km: 'តម្បាញហូល និងផាមួងនៅកោះដាច់' },
        { en: 'Traditional silversmithing along the Tonle Sap', km: 'សិប្បកម្មចម្លាក់ប្រាក់ប្រពៃណី' },
      ],
      milestones: [
        { period: '1618–1866', event: { en: 'Oudong serves as the royal capital of Cambodia', km: 'ឧត្តុង្គជារាជធានីរបស់ព្រះរាជាណាចក្រកម្ពុជា' } },
      ],
    },
    economy: {
      summary: {
        en: 'Combines metropolitan manufacturing and Techo International Airport infrastructure with intensive horticulture, silk crafts, and fisheries.',
        km: 'រួមបញ្ចូលឧស្សាហកម្មជាយក្រុង ហេដ្ឋារចនាសម្ព័ន្ធអាកាសយានដ្ឋានថ្មី កសិកម្មបន្លែ-ផ្លែឈើ និងសិប្បកម្មសូត្រ។',
      },
      keyProducts: [
        { en: 'Handwoven Khmer silk & silverware', km: 'សូត្រខ្មែរ និងគ្រឿងប្រាក់' },
        { en: 'Fresh vegetables, rice & aquaculture', km: 'បន្លែស្រស់ ស្រូវ និងវារីវប្បកម្ម' },
      ],
      sectors: [
        { en: 'Peri-urban Manufacturing & Aviation', km: 'ឧស្សាហកម្ម និងអាកាសចរណ៍' },
        { en: 'Agriculture & Artisanal Silk', km: 'កសិកម្ម និងសិប្បកម្មសូត្រ' },
      ],
      transport: {
        en: 'Crossed by all major national radial highways radiating from Phnom Penh.',
        km: 'ផ្លូវជាតិសំខាន់ៗទាំងអស់ចេញពីភ្នំពេញឆ្លងកាត់ខេត្តកណ្ដាល។',
      },
    },
    sourceIds: ['nis-cips-2024', 'unesco-tentative-kh', 'geoboundaries-khm'],
  },
  {
    id: 'kep',
    name: { en: 'Kep', km: 'កែប' },
    isoCode: 'KH-23',
    capital: { en: 'Kep', km: 'កែប' },
    region: 'coastal',
    isCapitalMunicipality: false,
    ...g('kep'),
    areaKm2: 336,
    population: { total: 48772, year: 2024, sourceType: 'official-survey', census2019: 42665 },
    populationDensity: 145.2,
    overview: {
      en: 'Cambodia’s smallest province by land area and population is a tranquil coastal enclave famous for blue swimming crabs cooked with green Kampot pepper, Kep National Park’s forested hill trails, offshore Koh Tonsay, and modernist mid-20th-century seaside villa ruins.',
      km: 'ជាខេត្តតូចជាងគេនៅកម្ពុជា ខេត្តកែបជាតំបន់ឆ្នេរសមុទ្រដ៏ស្ងប់ស្ងាត់ ល្បីល្បាញដោយក្តាមសេះឆាម្រេចខ្ចី ឧទ្យានជាតិកែប និងកោះទន្សាយ។',
    },
    geography: {
      terrain: {
        en: 'Compact coastal headland wrapped around a forested central hill (Kep National Park, 286 m), rocky coves, and a small Gulf archipelago.',
        km: 'ជ្រោយឆ្នេរសមុទ្រហ៊ុមព័ទ្ធភ្នំព្រៃឧទ្យានជាតិកែប និងប្រជុំកោះតូចៗ។',
      },
      mountains: ['Kep Hill (286 m)'],
      rivers: ['Coastal tidal creeks'],
      lakes: ['Coastal salt pans'],
      climate: {
        en: 'Mild maritime tropical climate refreshed by Gulf of Thailand sea breezes.',
        km: 'អាកាសធាតុឆ្នេរសមុទ្រត្រជាក់ស្រួលដោយខ្យល់សមុទ្រ។',
      },
      naturalResources: {
        en: 'Seagrass beds, marine crab & shellfish fisheries, coastal forest park, salt pans.',
        km: 'វាលស្មៅសមុទ្រ ធនធានក្តាមសេះ ព្រៃឧទ្យានជាតិ និងស្រែអំបិល។',
      },
      neighbors: ['kampot'],
    },
    historyAndCulture: {
      summary: {
        en: 'Founded in 1908 as Kep-sur-Mer, it flourished in the 1950s–1960s Sangkum Reastr Niyum era with innovative tropical modernist villas designed by Khmer architects before transitioning into an eco-coastal destination.',
        km: 'បង្កើតឡើងក្នុងឆ្នាំ ១៩០៨ និងរីកចម្រើនខ្លាំងក្នុងទសវត្សរ៍ឆ្នាំ ១៩៥០–១៩៦០ ដោយមានស្ថាបត្យកម្មវីឡាសម័យសង្គមរាស្ត្រនិយម។',
      },
      culturalIdentity: {
        en: 'Intimate fishing-coast culture centered on the Kep Crab Market, marine conservation, and quiet island retreats.',
        km: 'វប្បធម៌នេសាទឆ្នេរសមុទ្រ ផ្សារក្តាមកែប និងការអភិរក្សសមុទ្រ។',
      },
      traditions: [
        { en: 'Artisanal crab trapping & coastal seafood cuisine', km: 'ការនេសាទក្តាមសេះ និងម្ហូបសមុទ្រកែប' },
      ],
      milestones: [
        { period: '1993', event: { en: 'Kep National Park established to protect coastal hill forest', km: 'បង្កើតឧទ្យានជាតិកែបដើម្បីអភិរក្សព្រៃឈើលើភ្នំ' } },
        { period: '2008', event: { en: 'Elevated from municipality to full provincial status', km: 'ដំឡើងឋានៈពីក្រុងទៅជាខេត្តកែប' } },
      ],
    },
    economy: {
      summary: {
        en: 'Driven by coastal eco-tourism, small-scale marine fisheries, salt harvesting, and pepper farming.',
        km: 'ពឹងផ្អែកលើអេកូទេសចរណ៍ឆ្នេរ នេសាទសមុទ្រ ស្រែអំបិល និងដំណាំម្រេច។',
      },
      keyProducts: [
        { en: 'Blue swimming crabs & fresh seafood', km: 'ក្តាមសេះ និងគ្រឿងសមុទ្រស្រស់' },
        { en: 'Sea salt & Kampot/Kep pepper', km: 'អំបិលសមុទ្រ និងម្រេច' },
      ],
      sectors: [
        { en: 'Coastal Eco-tourism', km: 'អេកូទេសចរណ៍ឆ្នេរសមុទ្រ' },
        { en: 'Marine Fisheries', km: 'ជលផលសមុទ្រ' },
      ],
      transport: {
        en: 'Connected via National Road 33 and boat pier to Koh Tonsay.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៣៣ និងកំពង់ផែទូកទៅកោះទន្សាយ។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'koh-kong',
    name: { en: 'Koh Kong', km: 'កោះកុង' },
    isoCode: 'KH-9',
    capital: { en: 'Khemarak Phoumin', km: 'ខេមរភូមិន្ទ' },
    region: 'coastal',
    isCapitalMunicipality: false,
    ...g('koh-kong'),
    areaKm2: 10090,
    population: { total: 140962, year: 2024, sourceType: 'official-survey', census2019: 125902 },
    populationDensity: 14.0,
    overview: {
      en: 'Cambodia’s southwestern wilderness frontier spans the dense rainforests of the Cardamom Mountains, Southeast Asia’s largest intact coastal mangrove estuary at Peam Krasaop, dramatic waterfalls, and pristine islands along the Gulf of Thailand.',
      km: 'ជាតំបន់ធម្មជាតិភាគនិរតីដ៏សម្បូរបែប ខេត្តកោះកុងគ្របដណ្តប់លើព្រៃត្រូពិកជួរភ្នំក្រវាញ ព្រៃកោងកាងពាមក្រសោប ទឹកជ្រោះតាតៃ និងកោះសមុទ្រដ៏ស្រស់ស្អាត។',
    },
    geography: {
      terrain: {
        en: 'Steep rainforest-covered Cardamom ranges descending abruptly to tidal mangrove estuaries, winding rivers, and Koh Kong Island.',
        km: 'ជួរភ្នំក្រវាញគ្របដណ្តប់ដោយព្រៃស្រោង ព្រែកព្រៃកោងកាង និងកោះកុងក្រៅ។',
      },
      mountains: ['Cardamom Mountains (Southern & Central ranges)'],
      rivers: ['Tatai River', 'Kah Bpow River', 'Prek Piphot'],
      lakes: ['Peam Krasaop coastal estuary'],
      climate: {
        en: 'Among the wettest regions in Cambodia, receiving over 3,000 mm of annual monsoon rainfall that sustains dense rainforests.',
        km: 'ជាតំបន់មានទឹកភ្លៀងធ្លាក់ច្រើនជាងគេនៅកម្ពុជា (ជាង ៣,០០០ ម.ម ក្នុងមួយឆ្នាំ)។',
      },
      naturalResources: {
        en: 'Old-growth tropical rainforest, mangrove sanctuaries, hydropower rivers, rich marine biodiversity.',
        km: 'ព្រៃត្រូពិក ព្រៃកោងកាង ធនធានវារីអគ្គិសនី និងជីវចម្រុះសមុទ្រ។',
      },
      neighbors: ['pursat', 'kampong-speu', 'kampot', 'preah-sihanouk'],
    },
    historyAndCulture: {
      summary: {
        en: 'Long isolated by mountains and rivers until bridge construction along National Road 48 in the 2000s, Koh Kong retains strong coastal fishing traditions and indigenous Chong communities in the Areng Valley.',
        km: 'ធ្លាប់ជាតំបន់ដាច់ស្រយាលដោយភ្នំ និងព្រែកទឹក រហូតដល់មានការសាងសង់ស្ពានតាមផ្លូវជាតិលេខ ៤៨ ហើយរក្សាបាននូវសហគមន៍ជនជាតិជងនៅជ្រលងអារ៉ែង។',
      },
      culturalIdentity: {
        en: 'Defined by community-based rainforest conservation (Chi Phat), mangrove fishing villages, and cross-border coastal culture.',
        km: 'ល្បីល្បាញដោយអេកូទេសចរណ៍សហគមន៍ជីផាត និងភូមិនេសាទព្រៃកោងកាង។',
      },
      traditions: [
        { en: 'Community eco-tourism & wildlife guiding at Chi Phat', km: 'អេកូទេសចរណ៍សហគមន៍ជីផាត' },
        { en: 'Mangrove estuary crab & oyster harvesting', km: 'ការនេសាទក្តាម និងគ្រុំតាមព្រៃកោងកាង' },
      ],
      milestones: [
        { period: '1993', event: { en: 'Botum Sakor National Park & Peam Krasaop Wildlife Sanctuary created', km: 'បង្កើតឧទ្យានជាតិបុទុមសាគរ និងដែនជម្រកពាមក្រសោប' } },
      ],
    },
    economy: {
      summary: {
        en: 'Balances eco-tourism, marine fisheries, hydropower, special economic zone trade near the Cham Yeam border, and coastal infrastructure.',
        km: 'រួមបញ្ចូលអេកូទេសចរណ៍ ជលផលសមុទ្រ វារីអគ្គិសនី និងតំបន់សេដ្ឋកិច្ចពិសេសចាំយាម។',
      },
      keyProducts: [
        { en: 'Marine seafood, green crabs & dried shrimp', km: 'គ្រឿងសមុទ្រ ក្តាមថ្ម និងបង្គាក្រៀម' },
        { en: 'Clean hydropower & eco-tourism', km: 'ថាមពលវារីអគ្គិសនី និងអេកូទេសចរណ៍' },
      ],
      sectors: [
        { en: 'Eco-tourism & Conservation', km: 'អេកូទេសចរណ៍ និងអភិរក្ស' },
        { en: 'Fisheries & Border Industry', km: 'ជលផល និងឧស្សាហកម្មព្រំដែន' },
      ],
      transport: {
        en: 'National Road 48 links Koh Kong to National Road 4 and the Cham Yeam border crossing with Thailand.',
        km: 'ផ្លូវជាតិលេខ ៤៨ តភ្ជាប់ទៅផ្លូវជាតិលេខ ៤ និងច្រកព្រំដែនចាំយាម។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'kratie',
    name: { en: 'Kratie', km: 'ក្រចេះ' },
    isoCode: 'KH-10',
    capital: { en: 'Kratie', km: 'ក្រចេះ' },
    region: 'plateau-mountain',
    isCapitalMunicipality: false,
    ...g('kratie'),
    areaKm2: 11094,
    population: { total: 441078, year: 2024, sourceType: 'official-survey', census2019: 374755 },
    populationDensity: 39.8,
    overview: {
      en: 'Bisected by a wide, island-studded stretch of the Mekong River, Kratie is world-famous as the primary sanctuary for Cambodia’s critically endangered Mekong Irrawaddy dolphins at Kampi, alongside peaceful riverfront heritage and Koh Trong island.',
      km: 'ឆ្លងកាត់ដោយដងទន្លេមេគង្គដ៏ធំទូលាយ ខេត្តក្រចេះល្បីល្បាញទូទាំងពិភពលោកជាជម្រកសំខាន់បំផុតនៃសត្វផ្សោតទឹកសាបទន្លេមេគង្គនៅអន្លង់កាំពី និងកោះទ្រង់។',
    },
    geography: {
      terrain: {
        en: 'Wide braided Mekong River channel with sandy islands and deep-water dolphin pools, flanked by eastern dipterocarp forests and gentle plateaus.',
        km: 'ដងទន្លេមេគង្គមានកោះខ្សាច់ និងអន្លង់ទឹកជ្រៅ អមដោយព្រៃឈើភាគខាងកើត។',
      },
      mountains: ['Phnom Sambok'],
      rivers: ['Mekong River', 'Prek Te River'],
      lakes: ['Kampi deep river pools'],
      climate: {
        en: 'Tropical monsoon with dramatic seasonal Mekong water-level shifts that expose white sandbars in the dry season.',
        km: 'អាកាសធាតុត្រូពិកមូសុង មានឆ្នេរខ្សាច់ទន្លេមេគង្គលេចឡើងនៅរដូវប្រាំង។',
      },
      naturalResources: {
        en: 'Critical freshwater biodiversity (Irrawaddy dolphin, Cantor’s giant softshell turtle), timber & rubber lands.',
        km: 'ជីវចម្រុះទឹកសាបកម្រ (ផ្សោតមេគង្គ អណ្តើកកន្ធាយក្បាលកង្កែប) និងដីកសិកម្ម។',
      },
      neighbors: ['stung-treng', 'mondulkiri', 'tboung-khmum', 'kampong-cham', 'kampong-thom'],
    },
    historyAndCulture: {
      summary: {
        en: 'Centered historically near Sambor (ancient Sambhupura, an important Chenla-era Mekong polity), Kratie retains wooden Khmer stilt houses, historic riverfront shophouses, and the 100-Pillar Pagoda at Sambor.',
        km: 'ជាទីតាំងអតីតនគរសម្ភុបុរៈ (សំបូរ) សម័យចេនឡា ខេត្តក្រចេះមានវត្តសសរ ១០០ និងផ្ទះឈើបុរាណខ្មែរ។',
      },
      culturalIdentity: {
        en: 'Known for river conservation ethics, Koh Trong pomelo orchards, kralan (bamboo sticky rice), and quiet Mekong sunsets.',
        km: 'ល្បីល្បាញដោយការអភិរក្សផ្សោតមេគង្គ ក្រូចថ្លុងកោះទ្រង់ និងក្រឡានថ្មគ្រែ។',
      },
      traditions: [
        { en: 'Kralan (bamboo-roasted sticky rice) of Thma Krae', km: 'ក្រឡានថ្មគ្រែដ៏ល្បីល្បាញ' },
        { en: 'Community dolphin conservation & softshell turtle protection', km: 'ការអភិរក្សផ្សោត និងកន្ធាយក្បាលកង្កែបសហគមន៍' },
      ],
      milestones: [
        { period: '8th c. CE', event: { en: 'Sambhupura (Sambor) flourishes as a Mekong Chenla center', km: 'សម្ភុបុរៈរីកចម្រើនជាមជ្ឈមណ្ឌលសម័យចេនឡា' } },
      ],
    },
    economy: {
      summary: {
        en: 'Agriculture (rubber, cashews, cassava, Koh Trong pomelos), river fisheries, and wildlife eco-tourism.',
        km: 'កសិកម្ម (កៅស៊ូ ស្វាយចន្ទី ក្រូចថ្លុងកោះទ្រង់) នេសាទ និងអេកូទេសចរណ៍ផ្សោត។',
      },
      keyProducts: [
        { en: 'Koh Trong pomelos & Thma Krae kralan', km: 'ក្រូចថ្លុងកោះទ្រង់ និងក្រឡានថ្មគ្រែ' },
        { en: 'Rubber, cashews & cassava', km: 'កៅស៊ូ ស្វាយចន្ទី និងដំឡូងមី' },
      ],
      sectors: [
        { en: 'Agriculture & Plantations', km: 'កសិកម្ម និងចម្ការ' },
        { en: 'River Eco-tourism', km: 'អេកូទេសចរណ៍តាមដងទន្លេ' },
      ],
      transport: {
        en: 'National Road 7 links Kratie to Kampong Cham, Stung Treng, and Laos; a new Mekong bridge is expanding connectivity.',
        km: 'ផ្លូវជាតិលេខ ៧ តភ្ជាប់កំពង់ចាម ស្ទឹងត្រែង និងប្រទេសឡាវ។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
  {
    id: 'mondulkiri',
    name: { en: 'Mondulkiri', km: 'មណ្ឌលគិរី' },
    isoCode: 'KH-11',
    capital: { en: 'Senmonorom', km: 'សែនមនោរម្យ' },
    region: 'plateau-mountain',
    isCapitalMunicipality: false,
    ...g('mondulkiri'),
    areaKm2: 14288,
    population: { total: 93657, year: 2024, sourceType: 'official-survey', census2019: 92213 },
    populationDensity: 6.6,
    overview: {
      en: 'Cambodia’s largest yet most sparsely populated province rises across cool, pine-studded volcanic hills in the far east. Mondulkiri is the ancestral homeland of the Bunong people and home to Bou Sra Waterfall, wild-forest elephant sanctuaries, and specialty highland coffee.',
      km: 'ជាខេត្តធំជាងគេតែមានប្រជាជនរស់នៅតិចជាងគេនៅកម្ពុជា ខេត្តមណ្ឌលគិរីមានភ្នំខ្ពង់រាបអាកាសធាតុត្រជាក់ ជាទឹកដីជនជាតិដើមភាគតិចព្នង ទឹកជ្រោះប៊ូស្រា និងចម្ការកាហ្វេខ្ពង់រាប។',
    },
    geography: {
      terrain: {
        en: 'Undulating volcanic highland plateau (600–900+ m around Senmonorom) covered in montane grasslands, pine groves, and vast eastern plains wildlife sanctuaries.',
        km: 'ខ្ពង់រាបភ្នំភ្លើង (កម្ពស់ ៦០០–៩០០ ម៉ែត្រ) មានវាលស្មៅលើភ្នំ ព្រៃស្រល់ និងដែនជម្រកសត្វព្រៃដ៏ធំទូលាយ។',
      },
      mountains: ['Phnom Dos Kramom', 'Senmonorom Highlands', 'Phnom Nam Lyr'],
      rivers: ['Srepok River', 'Prek Te River'],
      lakes: ['Highland forest streams & Bou Sra cascades'],
      climate: {
        en: 'Notably cooler than lowland Cambodia, with crisp dry-season nights (10–15°C) and misty monsoon hills.',
        km: 'អាកាសធាតុត្រជាក់ជាងវាលទំនាប ជាពិសេសនៅពេលយប់រដូវប្រាំង។',
      },
      naturalResources: {
        en: 'Protected wildlife sanctuaries (Keo Seima, Phnom Prich, Srepok), basalt volcanic soils, wild forest honey.',
        km: 'ដែនជម្រកសត្វព្រៃកែវសីមា ភ្នំព្រេច ស្រែពក ដីក្រហមភ្នំភ្លើង និងទឹកឃ្មុំព្រៃ។',
      },
      neighbors: ['ratanakiri', 'stung-treng', 'kratie'],
    },
    historyAndCulture: {
      summary: {
        en: 'Established as a province in 1961, Mondulkiri is deeply shaped by Bunong (Phnong) indigenous communities whose animist cosmology reveres sacred forests, spirit hills, and domestic Asian elephants.',
        km: 'បង្កើតជាខេត្តក្នុងឆ្នាំ ១៩៦១ មណ្ឌលគិរីមានវប្បធម៌ជនជាតិដើមភាគតិចព្នងដែលគោរពព្រៃស័ក្តិសិទ្ធិ និងដំរីអាស៊ី។',
      },
      culturalIdentity: {
        en: 'Celebrated for Bunong gong ensembles, handwoven backstrap textiles, ethical elephant sanctuaries, and highland coffee.',
        km: 'ល្បីល្បាញដោយភ្លេងគងជនជាតិព្នង តម្បាញប្រពៃណី ការអភិរក្សដំរី និងកាហ្វេមណ្ឌលគិរី។',
      },
      traditions: [
        { en: 'Bunong bronze gong music & rice-wine jar ceremonies', km: 'តន្ត្រីគង និងពិធីផឹកស្រាពាងជនជាតិព្នង' },
        { en: 'Ethical Asian elephant forest sanctuaries', km: 'ការអភិរក្សដំរីអាស៊ីក្នុងព្រៃធម្មជាតិ' },
      ],
      milestones: [
        { period: '1961', event: { en: 'Mondulkiri established as an independent province from Kratie', km: 'បង្កើតជាខេត្តមណ្ឌលគិរីដោយឡែកពីខេត្តក្រចេះ' } },
      ],
    },
    economy: {
      summary: {
        en: 'Specialty highland coffee, avocados, passionfruit, pepper, wild forest honey, and conservation-led eco-tourism.',
        km: 'កាហ្វេខ្ពង់រាប ផ្លែប័រ ផាសិន ម្រេច ទឹកឃ្មុំព្រៃ និងអេកូទេសចរណ៍។',
      },
      keyProducts: [
        { en: 'Mondulkiri highland Arabica & Robusta coffee', km: 'កាហ្វេមណ្ឌលគិរី' },
        { en: 'Avocados, wild forest honey & black pepper', km: 'ផ្លែប័រ ទឹកឃ្មុំព្រៃ និងម្រេច' },
      ],
      sectors: [
        { en: 'Highland Specialty Agriculture', km: 'កសិកម្មខ្ពង់រាប' },
        { en: 'Wildlife & Indigenous Eco-tourism', km: 'អេកូទេសចរណ៍សត្វព្រៃ និងជនជាតិដើម' },
      ],
      transport: {
        en: 'Connected by National Road 76 to Kratie and Ratanakiri.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៧៦ ទៅក្រចេះ និងរតនគិរី។',
      },
    },
    sourceIds: ['nis-cips-2024', 'moe-cambodia', 'geoboundaries-khm'],
  },
  {
    id: 'oddar-meanchey',
    name: { en: 'Oddar Meanchey', km: 'ឧត្តរមានជ័យ' },
    isoCode: 'KH-22',
    capital: { en: 'Samraong', km: 'សំរោង' },
    region: 'tonle-sap',
    isCapitalMunicipality: false,
    ...g('oddar-meanchey'),
    areaKm2: 6158,
    population: { total: 267703, year: 2024, sourceType: 'official-survey', census2019: 261252 },
    populationDensity: 43.5,
    overview: {
      en: 'Resting along the southern escarpment of the Dangrek Mountains in far northern Cambodia, Oddar Meanchey features remote sandstone border temples, community-managed dry forests, and emerging cross-border agriculture.',
      km: 'ស្ថិតនៅជាប់ជួរភ្នំដងរែកភាគខាងជើងប្រទេស ខេត្តឧត្តរមានជ័យមានប្រាសាទបុរាណតាមជួរភ្នំ ព្រៃឈើសហគមន៍ និងកសិកម្មតាមព្រំដែន។',
    },
    geography: {
      terrain: {
        en: 'Low northern plains rising sharply to the sandstone cliff escarpment of the Dangrek Mountains along the Thai frontier.',
        km: 'វាលទំនាបភាគខាងជើងឡើងទៅច្រាំងថ្មភក់នៃជួរភ្នំដងរែក។',
      },
      mountains: ['Dangrek Mountains (northern border escarpment)'],
      rivers: ['Stung Sreng (upper watershed)'],
      lakes: ['Community reservoirs & seasonal ponds'],
      climate: {
        en: 'Tropical savanna with hot dry seasons and distinct monsoon rains.',
        km: 'អាកាសធាតុត្រូពិកសាវ៉ាណា មានរដូវប្រាំងក្តៅ និងរដូវវស្សាច្បាស់លាស់។',
      },
      naturalResources: {
        en: 'Community forests, dry dipterocarp woodlands, cassava and rice lands.',
        km: 'ព្រៃសហគមន៍ និងដីកសិកម្ម។',
      },
      neighbors: ['banteay-meanchey', 'siem-reap', 'preah-vihear'],
    },
    historyAndCulture: {
      summary: {
        en: 'Traversed by Angkorian royal roads across the Dangrek passes (including the Ta Muen temple group), Oddar Meanchey was re-established as a province in 1999 following decades of frontier conflict.',
        km: 'ជាច្រកផ្លូវបុរាណសម័យអង្គរឆ្លងជួរភ្នំដងរែក និងត្រូវបានបង្កើតជាខេត្តឡើងវិញក្នុងឆ្នាំ ១៩៩៩។',
      },
      culturalIdentity: {
        en: 'Resilient northern rural communities combining Khmer agrarian life with community forest stewardship.',
        km: 'សហគមន៍ជនបទភាគខាងជើងផ្សារភ្ជាប់នឹងការការពារព្រៃឈើសហគមន៍។',
      },
      traditions: [
        { en: 'Community forest conservation & traditional northern Khmer festivals', km: 'ការអភិរក្សព្រៃសហគមន៍ និងពិធីបុណ្យប្រពៃណី' },
      ],
      milestones: [
        { period: '1999', event: { en: 'Oddar Meanchey formally re-established as a Cambodian province', km: 'បង្កើតខេត្តឧត្តរមានជ័យឡើងវិញជាផ្លូវការ' } },
      ],
    },
    economy: {
      summary: {
        en: 'Agriculture (cassava, rice, cashews) and border commerce through O’Smach and Choam crossings.',
        km: 'កសិកម្ម (ដំឡូងមី ស្រូវ ស្វាយចន្ទី) និងពាណិជ្ជកម្មច្រកព្រំដែនអូរស្មាច់ និងជាំ។',
      },
      keyProducts: [
        { en: 'Cassava, rice & cashew nuts', km: 'ដំឡូងមី ស្រូវ និងស្វាយចន្ទី' },
      ],
      sectors: [
        { en: 'Agriculture', km: 'កសិកម្ម' },
        { en: 'Border Trade', km: 'ពាណិជ្ជកម្មព្រំដែន' },
      ],
      transport: {
        en: 'Linked via National Road 68 and northern border highway 67.',
        km: 'តភ្ជាប់ដោយផ្លូវជាតិលេខ ៦៨ និងលេខ ៦៧។',
      },
    },
    sourceIds: ['nis-cips-2024', 'geoboundaries-khm', 'odc-cambodia'],
  },
];
