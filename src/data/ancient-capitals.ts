import type { HistoricalPeriodId, LocalizedText } from '@/schemas/atlas.schema';

export interface AncientCapital {
  id: string;
  order: number;
  name: LocalizedText;
  historicalTitle: LocalizedText;
  classification: 'archaeological-center' | 'imperial-capital' | 'royal-capital' | 'modern-capital';
  periodRange: LocalizedText;
  periodId: HistoricalPeriodId;
  dateConfidence: 'documented' | 'approximate' | 'archaeological-estimate';
  provinceId: string;
  coordinates: [number, number];
  associatedRulers: LocalizedText[];
  summary: LocalizedText;
  archaeologicalNotes: LocalizedText;
  relatedLandmarkIds: string[];
  sourceIds: string[];
}

export const ANCIENT_CAPITALS: AncientCapital[] = [
  {
    id: 'angkor-borei-capital',
    order: 1,
    name: { en: 'Angkor Borei', km: 'អង្គរបុរី' },
    historicalTitle: { en: 'Funan Urban & Political Center', km: 'មជ្ឈមណ្ឌលនយោបាយសម័យហ្វូណន' },
    classification: 'archaeological-center',
    periodRange: { en: 'c. 4th c. BCE – 6th c. CE', km: 'ប្រហែលសតវត្សទី៤ មុន គ.ស. – សតវត្សទី៦ នៃគ.ស.' },
    periodId: 'prehistoric-funan',
    dateConfidence: 'archaeological-estimate',
    provinceId: 'takeo',
    coordinates: [104.977, 10.992],
    associatedRulers: [
      { en: 'Rudravarman (r. c. 514–539 CE)', km: 'ព្រះបាទរុទ្រវរ្ម័ន' },
    ],
    summary: {
      en: 'A walled and moated lowland city in modern Takeo Province linked by ancient canals to the coastal port of Oc Eo. Excavations by the Lower Mekong Archaeological Project document brick monuments, radiocarbon-dated habitation, and early Sanskrit and Old Khmer epigraphy (including K. 600, dated 611 CE).',
      km: 'ទីក្រុងបុរាណមានកំពែង និងគូទឹកនៅខេត្តតាកែវ តភ្ជាប់តាមព្រែកជីកបុរាណទៅកំពង់ផែអូរកែវ។ កំណាយបុរាណវិទ្យាបានរកឃើញសំណង់ឥដ្ឋ និងសិលាចារឹកភាសាខ្មែរបុរាណដំបូងគេ (K. 600 ឆ្នាំ ៦១១)។',
    },
    archaeologicalNotes: {
      en: 'Scholars classify Angkor Borei as a major Funan political and economic center; its identification with the "Vyadhapura" of Chinese chronicles remains discussed.',
      km: 'អ្នកប្រាជ្ញចាត់ទុកអង្គរបុរីជាមជ្ឈមណ្ឌលនយោបាយ និងសេដ្ឋកិច្ចដ៏សំខាន់នៃសម័យហ្វូណន។',
    },
    relatedLandmarkIds: ['angkor-borei', 'phnom-da'],
    sourceIds: ['unesco-tentative-kh', 'efeo-khmer-history'],
  },
  {
    id: 'ishanapura-sambor-prei-kuk',
    order: 2,
    name: { en: 'Ishanapura (Sambor Prei Kuk)', km: 'ឦសានបុរៈ (សំបូរព្រៃគុក)' },
    historicalTitle: { en: 'Chenla Royal Capital', km: 'រាជធានីសម័យចេនឡា' },
    classification: 'royal-capital',
    periodRange: { en: 'Late 6th – 7th Century CE', km: 'ចុងសតវត្សទី៦ – សតវត្សទី៧ នៃគ.ស.' },
    periodId: 'chenla',
    dateConfidence: 'documented',
    provinceId: 'kampong-thom',
    coordinates: [105.043, 12.868],
    associatedRulers: [
      { en: 'Ishanavarman I (r. c. 616–637 CE)', km: 'ព្រះបាទឦសានវរ្ម័នទី១' },
    ],
    summary: {
      en: 'Established by King Ishanavarman I along the Stung Sen River in Kampong Thom, Ishanapura was the monumental brick capital of the Chenla polity and is inscribed as a UNESCO World Heritage Site (2017).',
      km: 'ស្ថាបនាដោយព្រះបាទឦសានវរ្ម័នទី១ តាមដងស្ទឹងសែន ខេត្តកំពង់ធំ ឦសានបុរៈគឺជារាជធានីសម័យចេនឡា និងជាបេតិកភណ្ឌពិភពលោក UNESCO (២០១៧)។',
    },
    archaeologicalNotes: {
      en: 'Encompasses a moated urban enclosure to the west and over 100 brick sanctuaries (including unique octagonal towers) grouped across Prasat Tao, Prasat Yeai Poeun, and Prasat Sambor.',
      km: 'រួមមានទីក្រុងមានគូទឹកនៅខាងលិច និងប្រាសាទឥដ្ឋជាង ១០០ ប្រាសាទរួមទាំងប្រាសាទរាងប្រាំបីជ្រុងដ៏កម្រ។',
    },
    relatedLandmarkIds: ['sambor-prei-kuk'],
    sourceIds: ['unesco-sambor', 'efeo-khmer-history'],
  },
  {
    id: 'mahendraparvata-phnom-kulen',
    order: 3,
    name: { en: 'Mahendraparvata (Phnom Kulen)', km: 'មហេន្ទ្របព៌ត (ភ្នំគូលែន)' },
    historicalTitle: { en: 'Consecration Capital of the Angkorian Polity', km: 'រាជធានីស្ថាបនាអាណាចក្រអង្គរ' },
    classification: 'imperial-capital',
    periodRange: { en: '802 CE (Early 9th Century)', km: 'គ.ស. ៨០២ (ដើមសតវត្សទី៩)' },
    periodId: 'early-angkor',
    dateConfidence: 'documented',
    provinceId: 'siem-reap',
    coordinates: [104.106, 13.567],
    associatedRulers: [
      { en: 'Jayavarman II (r. c. 802–835 CE)', km: 'ព្រះបាទជ័យវរ្ម័នទី២' },
    ],
    summary: {
      en: 'Atop the forested sandstone plateau of Phnom Kulen, Jayavarman II performed the 802 CE ritual proclaiming universal sovereignty (chakravartin), as recorded in the 1052 CE Sdok Kak Thom inscription.',
      km: 'នៅលើខ្ពង់រាបភ្នំគូលែន ព្រះបាទជ័យវរ្ម័នទី២ បានប្រារព្ធពិធីទេវរាជ្យក្នុងឆ្នាំ ៨០២ ដើម្បីប្រកាសឯករាជ្យភាព និងបង្រួបបង្រួមកម្ពុជា។',
    },
    archaeologicalNotes: {
      en: 'Airborne LiDAR surveys (2012–2015) revealed an extensive planned urban grid of earthen avenues, reservoirs, and dozens of brick temples beneath Phnom Kulen’s forest canopy.',
      km: 'ការស្កេន LiDAR (២០១២–២០១៥) បានរកឃើញប្លង់ទីក្រុងបុរាណ ផ្លូវថ្នល់ បារាយណ៍ និងប្រាសាទឥដ្ឋជាច្រើនក្រោមព្រៃភ្នំគូលែន។',
    },
    relatedLandmarkIds: ['phnom-kulen', 'kbal-spean'],
    sourceIds: ['apsara-authority', 'efeo-khmer-history'],
  },
  {
    id: 'hariharalaya-roluos',
    order: 4,
    name: { en: 'Hariharalaya (Roluos)', km: 'ហរិហរាល័យ (រលួស)' },
    historicalTitle: { en: 'First Lowland Angkorian Capital', km: 'រាជធានីវាលទំនាបអង្គរដំបូង' },
    classification: 'imperial-capital',
    periodRange: { en: 'c. 802 – 889 CE', km: 'គ.ស. ៨០២ – ៨៨៩' },
    periodId: 'early-angkor',
    dateConfidence: 'documented',
    provinceId: 'siem-reap',
    coordinates: [103.974, 13.336],
    associatedRulers: [
      { en: 'Jayavarman II (r. c. 802–835 CE)', km: 'ព្រះបាទជ័យវរ្ម័នទី២' },
      { en: 'Indravarman I (r. 877–889 CE)', km: 'ព្រះបាទឥន្ទ្រវរ្ម័នទី១' },
    ],
    summary: {
      en: 'Located 13 km southeast of modern Siem Reap, Hariharalaya pioneered the classic Angkorian urban triad: a monumental baray (Indratataka), ancestral temples (Preah Ko, Lolei), and the stepped sandstone temple-mountain of Bakong (881 CE).',
      km: 'ស្ថិតនៅចម្ងាយ ១៣ គ.ម ភាគអាគ្នេយ៍ក្រុងសៀមរាប ហរិហរាល័យបានត្រួសត្រាយគំរូរាជធានីអង្គរ៖ បារាយណ៍ឥន្ទ្រតដាក ប្រាសាទព្រះគោ លលៃ និងប្រាសាទភ្នំបាគង (៨៨១)។',
    },
    archaeologicalNotes: {
      en: 'Demonstrates the transition from brick sanctuaries to monumental sandstone mountain architecture.',
      km: 'បង្ហាញពីការវិវត្តពីស្ថាបត្យកម្មឥដ្ឋមកជាប្រាសាទភ្នំថ្មភក់ដ៏មហិមា។',
    },
    relatedLandmarkIds: ['bakong', 'preah-ko', 'lolei'],
    sourceIds: ['unesco-angkor', 'apsara-authority'],
  },
  {
    id: 'yasodharapura',
    order: 5,
    name: { en: 'Yasodharapura (First Angkor)', km: 'យសោធរបុរៈ (អង្គរដំបូង)' },
    historicalTitle: { en: 'Imperial Capital of the Khmer Empire', km: 'រាជធានីមហានគរអង្គរ' },
    classification: 'imperial-capital',
    periodRange: { en: 'c. 889 – 1177 CE (with 928–944 interlude)', km: 'គ.ស. ៨៨៩ – ១១៧៧' },
    periodId: 'classical-angkor',
    dateConfidence: 'documented',
    provinceId: 'siem-reap',
    coordinates: [103.856, 13.424],
    associatedRulers: [
      { en: 'Yasovarman I (r. 889–910)', km: 'ព្រះបាទយសោវរ្ម័នទី១' },
      { en: 'Suryavarman I (r. 1006–1050)', km: 'ព្រះបាទសូរ្យវរ្ម័នទី១' },
      { en: 'Suryavarman II (r. 1113–c. 1150)', km: 'ព្រះបាទសូរ្យវរ្ម័នទី២' },
    ],
    summary: {
      en: 'Founded by Yasovarman I around Phnom Bakheng and expanded over centuries with the East and West Barays, Baphuon, and Angkor Wat, Yasodharapura became the largest pre-industrial urban complex in the world.',
      km: 'ស្ថាបនាដោយព្រះបាទយសោវរ្ម័នទី១ ជុំវិញភ្នំបាខែង និងពង្រីកបន្តបន្ទាប់ដោយបារាយណ៍ខាងកើត-ខាងលិច បាពួន និងប្រាសាទអង្គរវត្ត។',
    },
    archaeologicalNotes: {
      en: 'Spanned over 1,000 km² of integrated hydraulic infrastructure, residential grids, and stone temple complexes.',
      km: 'លាតសន្ធឹងលើផ្ទៃដីជាង ១,០០០ គ.ម² ដែលមានប្រព័ន្ធធារាសាស្ត្រ និងប្រាសាទថ្មភក់ដ៏អស្ចារ្យ។',
    },
    relatedLandmarkIds: ['phnom-bakheng', 'angkor-wat', 'baphuon', 'east-mebon', 'pre-rup'],
    sourceIds: ['unesco-angkor', 'apsara-authority'],
  },
  {
    id: 'koh-ker-lingapura',
    order: 6,
    name: { en: 'Lingapura / Chok Gargyar (Koh Ker)', km: 'លិង្គបុរៈ / ឆោកគគ៌្យារ (កោះកេរ)' },
    historicalTitle: { en: '10th-Century Imperial Capital', km: 'រាជធានីសតវត្សទី១០' },
    classification: 'imperial-capital',
    periodRange: { en: '928 – 944 CE', km: 'គ.ស. ៩២៨ – ៩៤៤' },
    periodId: 'early-angkor',
    dateConfidence: 'documented',
    provinceId: 'preah-vihear',
    coordinates: [104.537, 13.783],
    associatedRulers: [
      { en: 'Jayavarman IV (r. 928–941 CE)', km: 'ព្រះបាទជ័យវរ្ម័នទី៤' },
      { en: 'Harshavarman II (r. 941–944 CE)', km: 'ព្រះបាទហស៌វរ្ម័នទី២' },
    ],
    summary: {
      en: 'Established roughly 85 km northeast of Angkor by Jayavarman IV, Koh Ker served as the imperial capital for 16 remarkable years and produced the 36-meter seven-tiered pyramid of Prasat Thom (UNESCO World Heritage, 2023).',
      km: 'ស្ថាបនាដោយព្រះបាទជ័យវរ្ម័នទី៤ កោះកេរបានធ្វើជារាជធានីរយៈពេល ១៦ ឆ្នាំ និងមានប្រាសាទប្រាង្គ ៧ ជាន់ដ៏ល្បីល្បាញ (បេតិកភណ្ឌពិភពលោក UNESCO ២០២៣)។',
    },
    archaeologicalNotes: {
      en: 'Renowned for dynamic, larger-than-life sandstone sculptures and a rapidly constructed ensemble of over 40 temples.',
      km: 'ល្បីល្បាញដោយបដិមាថ្មភក់ដ៏ធំ និងរស់រវើក រួមទាំងប្រាសាទជាង ៤០ ក្នុងបរិវេណរាជធានី។',
    },
    relatedLandmarkIds: ['koh-ker'],
    sourceIds: ['unesco-koh-ker', 'efeo-khmer-history'],
  },
  {
    id: 'angkor-thom-capital',
    order: 7,
    name: { en: 'Angkor Thom', km: 'អង្គរធំ' },
    historicalTitle: { en: 'Great Walled Capital of Jayavarman VII', km: 'រាជធានីអង្គរធំ' },
    classification: 'imperial-capital',
    periodRange: { en: 'c. 1181 – 1431 CE', km: 'គ.ស. ១១៨១ – ១៤៣១' },
    periodId: 'bayon-late-angkor',
    dateConfidence: 'documented',
    provinceId: 'siem-reap',
    coordinates: [103.859, 13.441],
    associatedRulers: [
      { en: 'Jayavarman VII (r. 1181–c. 1218)', km: 'ព្រះបាទជ័យវរ្ម័នទី៧' },
    ],
    summary: {
      en: 'Enclosed by 12 km of 8-meter laterite walls, five monumental face-tower gates, and a 100-meter-wide moat, Angkor Thom ("Great City") was built by Jayavarman VII around the Bayon state temple.',
      km: 'ហ៊ុមព័ទ្ធដោយកំពែងថ្មបាយក្រៀមប្រវែង ១២ គ.ម ក្លោងទ្វារធំទាំង ៥ និងគូទឹកទទឹង ១០០ ម៉ែត្រ អង្គរធំត្រូវបានសាងសង់ដោយព្រះបាទជ័យវរ្ម័នទី៧ ដោយមានប្រាសាទបាយ័នជាចំណុចកណ្ដាល។',
    },
    archaeologicalNotes: {
      en: 'Visited and vividly described in 1296–1297 by Chinese envoy Zhou Daguan in The Customs of Cambodia.',
      km: 'ត្រូវបានកត់ត្រាយ៉ាងលម្អិតដោយបេសកជនចិន ជីវ តាក្វាន់ ក្នុងឆ្នាំ ១២៩៦–១២៩៧។',
    },
    relatedLandmarkIds: ['bayon', 'ta-prohm', 'preah-khan', 'baphuon'],
    sourceIds: ['unesco-angkor', 'apsara-authority', 'efeo-khmer-history'],
  },
  {
    id: 'longvek-capital',
    order: 8,
    name: { en: 'Longvek', km: 'លង្វែក' },
    historicalTitle: { en: '16th-Century Fortified Royal Capital', km: 'រាជធានីលង្វែកសតវត្សទី១៦' },
    classification: 'royal-capital',
    periodRange: { en: 'c. 1528 – 1594 CE', km: 'គ.ស. ១៥២៨ – ១៥៩៤' },
    periodId: 'post-angkor',
    dateConfidence: 'documented',
    provinceId: 'kampong-chhnang',
    coordinates: [104.738, 11.869],
    associatedRulers: [
      { en: 'King Ang Chan I (r. 1516–1566)', km: 'ព្រះបាទអង្គចន្ទទី១' },
    ],
    summary: {
      en: 'Strategically sited along the Tonle Sap River in southern Kampong Chhnang, Longvek served as Cambodia’s fortified capital during a period of renewed maritime trade, Theravada Buddhist scholarship, and diplomatic contact with European and Asian merchants.',
      km: 'ស្ថិតនៅតាមដងទន្លេសាបក្នុងខេត្តកំពង់ឆ្នាំង លង្វែកធ្លាប់ជារាជធានីរឹងមាំ និងជាមជ្ឈមណ្ឌលវប្បធម៌ អក្សរសិល្ប៍ និងពាណិជ្ជកម្មដ៏សំខាន់ក្នុងសតវត្សទី១៦។',
    },
    archaeologicalNotes: {
      en: 'Earthen ramparts, Wat Tralaeng Kaeng, and historic moats remain visible in Longvek Commune today.',
      km: 'សំណល់កំពែងដី វត្តត្រឡែងកែង និងគូទឹកបុរាណនៅតែអាចទស្សនាបាននៅឃុំលង្វែកសព្វថ្ងៃ។',
    },
    relatedLandmarkIds: [],
    sourceIds: ['efeo-khmer-history', 'odc-cambodia'],
  },
  {
    id: 'oudong-capital',
    order: 9,
    name: { en: 'Oudong (Udongk Meanchey)', km: 'ឧត្តុង្គ (ឧត្តុង្គមានជ័យ)' },
    historicalTitle: { en: 'Post-Angkorian Royal Capital', km: 'រាជធានីឧត្តុង្គសម័យក្រោយអង្គរ' },
    classification: 'royal-capital',
    periodRange: { en: '1618 – 1866 CE', km: 'គ.ស. ១៦១៨ – ១៨៦៦' },
    periodId: 'post-angkor',
    dateConfidence: 'documented',
    provinceId: 'kandal',
    coordinates: [104.746, 11.823],
    associatedRulers: [
      { en: 'King Chey Chettha II (r. 1618–1628)', km: 'ព្រះបាទជ័យជេដ្ឋាទី២' },
      { en: 'King Ang Duong (r. 1848–1860)', km: 'ព្រះបាទអង្គឌួង' },
    ],
    summary: {
      en: 'Serving as Cambodia’s royal capital for nearly 250 years, Oudong’s twin ridges still hold the monumental stupas of Khmer monarchs (including King Ang Duong and King Monivong) and is inscribed on Cambodia’s UNESCO World Heritage Tentative List.',
      km: 'ធ្លាប់ជារាជធានីកម្ពុជាអស់រយៈពេលជិត ២៥០ ឆ្នាំ ភ្នំឧត្តុង្គនៅតែតម្កល់ព្រះចេតិយព្រះមហាក្សត្រខ្មែរជាច្រើនអង្គ និងស្ថិតក្នុងបញ្ជីបម្រុង UNESCO។',
    },
    archaeologicalNotes: {
      en: 'Royal necropolis spanning the Kandal–Kampong Speu border 40 km northwest of Phnom Penh.',
      km: 'ស្ថិតនៅព្រំប្រទល់ខេត្តកណ្ដាល និងកំពង់ស្ពឺ ចម្ងាយប្រហែល ៤០ គ.ម ភាគពាយ័ព្យរាជធានីភ្នំពេញ។',
    },
    relatedLandmarkIds: ['oudong'],
    sourceIds: ['unesco-tentative-kh', 'efeo-khmer-history'],
  },
  {
    id: 'phnom-penh-capital',
    order: 10,
    name: { en: 'Phnom Penh (Chaktomuk)', km: 'រាជធានីភ្នំពេញ (ចតុមុខ)' },
    historicalTitle: { en: '15th-Century & Contemporary National Capital', km: 'រាជធានីចតុមុខ និងរាជធានីបច្ចុប្បន្ន' },
    classification: 'modern-capital',
    periodRange: { en: '1430s–1505 & 1866 – Present', km: 'ទសវត្សរ៍ ១៤៣០–១៥០៥ និង ១៨៦៦ – បច្ចុប្បន្ន' },
    periodId: 'modern-cambodia',
    dateConfidence: 'documented',
    provinceId: 'phnom-penh',
    coordinates: [104.928, 11.563],
    associatedRulers: [
      { en: 'King Ponhea Yat (15th century)', km: 'ព្រះបាទពញាយ៉ាត' },
      { en: 'King Norodom (moved capital back in 1866)', km: 'ព្រះបាទនរោត្តម (១៨៦៦)' },
    ],
    summary: {
      en: 'Founded at the strategic Chaktomuk ("Four Faces") junction where the Upper Mekong, Lower Mekong, Tonle Sap, and Bassac rivers meet, Phnom Penh became Cambodia’s permanent modern capital in 1866 under King Norodom.',
      km: 'ស្ថិតនៅចំណុចប្រសព្វទន្លេបួនមុខ (ចតុមុខ) ភ្នំពេញបានក្លាយជារាជធានីអចិន្ត្រៃយ៍សម័យទំនើបក្នុងឆ្នាំ ១៨៦៦ ក្រោមរាជ្យព្រះបាទនរោត្តម។',
    },
    archaeologicalNotes: {
      en: 'Home to Wat Phnom, the Royal Palace & Silver Pagoda, National Museum of Cambodia, and iconic mid-20th-century New Khmer Architecture.',
      km: 'ជាទីតាំងវត្តភ្នំ ព្រះបរមរាជវាំង សារមន្ទីរជាតិកម្ពុជា និងស្ថាបត្យកម្មខ្មែរទំនើបសតវត្សទី២០។',
    },
    relatedLandmarkIds: ['royal-palace', 'wat-phnom', 'national-museum-of-cambodia', 'independence-monument'],
    sourceIds: ['national-museum-kh', 'odc-cambodia'],
  },
];
