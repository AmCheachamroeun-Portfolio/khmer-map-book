import type { LocalizedText } from '@/schemas/atlas.schema';

export interface TempleComplexZone {
  id: string;
  code: string;
  xPct: number; // Schematic plan coordinate (0–100)
  yPct: number; // Schematic plan coordinate (0–100)
  coordinates: [number, number]; // Actual geographic [lng, lat]
  kind: 'moat' | 'causeway' | 'gopura' | 'gallery' | 'tower' | 'library' | 'courtyard' | 'relief';
  name: LocalizedText;
  summary: LocalizedText;
  architecturalNote: LocalizedText;
}

export interface TempleComplexPlan {
  landmarkId: string;
  name: LocalizedText;
  orientation: LocalizedText;
  dimensionsLabel: LocalizedText;
  constructionPeriod: LocalizedText;
  patron: LocalizedText;
  schematicDisclaimer: LocalizedText;
  planLayout: 'angkor-wat' | 'bayon' | 'ta-prohm' | 'preah-vihear' | 'koh-ker';
  zones: TempleComplexZone[];
  sourceIds: string[];
}

export const TEMPLE_COMPLEX_PLANS: Record<string, TempleComplexPlan> = {
  'angkor-wat': {
    landmarkId: 'angkor-wat',
    name: { en: 'Angkor Wat Temple Complex', km: 'បរិវេណប្រាសាទអង្គរវត្ត' },
    orientation: { en: 'Faces West (unique among major Angkor temples)', km: 'បែរមុខទៅទិសខាងលិច' },
    dimensionsLabel: { en: 'Outer moat: 1.5 km × 1.3 km (~162.6 ha)', km: 'កសិណទឹកខាងក្រៅ៖ ១,៥ គ.ម × ១,៣ គ.ម (~១៦២,៦ ហិកតា)' },
    constructionPeriod: { en: 'Early–mid 12th century CE', km: 'ដើម–ពាក់កណ្ដាលសតវត្សទី១២' },
    patron: { en: 'King Suryavarman II', km: 'ព្រះបាទសូរ្យវរ្ម័នទី២' },
    schematicDisclaimer: {
      en: 'Educational schematic plan derived from EFEO & APSARA architectural surveys (not survey-grade CAD).',
      km: 'ប្លង់គំនូសអប់រំផ្អែកលើឯកសារស្ថាបត្យកម្ម EFEO និងអាជ្ញាធរជាតិអប្សរា។',
    },
    planLayout: 'angkor-wat',
    zones: [
      {
        id: 'aw-moat',
        code: '1',
        xPct: 12,
        yPct: 50,
        coordinates: [103.8602, 13.4125],
        kind: 'moat',
        name: { en: 'Outer Moat (190 m wide)', km: 'កសិណទឹកខាងក្រៅ (ទទឹង ១៩០ ម៉ែត្រ)' },
        summary: {
          en: 'A 5.5 km perimeter sandstone-lined moat symbolizing the Cosmic Ocean surrounding Mount Meru while stabilizing the temple’s sandy foundations against monsoon water-table shifts.',
          km: 'កសិណទឹកព័ទ្ធជុំវិញប្រវែង ៥,៥ គ.ម តំណាងឱ្យមហាសមុទ្រចក្រវាឡ និងជួយរក្សាលំនឹងគ្រឹះប្រាសាទ។',
        },
        architecturalNote: {
          en: 'Stepped laterite and sandstone embankments enclose ~5 million m³ of water.',
          km: 'ច្រាំងថ្មបាយក្រៀម និងថ្មភក់ជាជណ្ដើរ ផ្ទុកទឹកប្រមាណ ៥ លានម៉ែត្រគូប។',
        },
      },
      {
        id: 'aw-west-gopura',
        code: '2',
        xPct: 24,
        yPct: 50,
        coordinates: [103.8626, 13.4125],
        kind: 'gopura',
        name: { en: 'Western Entrance Gopura (Ta Reach)', km: 'ខ្លោងទ្វារខាងលិច (តារាជ្យ)' },
        summary: {
          en: 'Monumental 235-meter-wide outer gateway featuring three collapsed towers, elephant gates, and the venerated eight-armed sandstone statue of Vishnu (Ta Reach).',
          km: 'ខ្លោងទ្វារខាងក្រៅទទឹង ២៣៥ ម៉ែត្រ មានច្រកដំរី និងរូបបដិមាព្រះវិស្ណុដៃប្រាំបី (តារាជ្យ)។',
        },
        architecturalNote: {
          en: 'Corbelled sandstone gallery wings with carved devata niches.',
          km: 'ថែវថ្មភក់មានចម្លាក់ទេពអប្សរា និងទេវតា។',
        },
      },
      {
        id: 'aw-causeway',
        code: '3',
        xPct: 38,
        yPct: 50,
        coordinates: [103.8645, 13.4125],
        kind: 'causeway',
        name: { en: 'Naga-Balustrade Causeway & Reflection Ponds', km: 'ស្ពានហាលនាគរាជ និងស្រះទឹកឆ្លុះ' },
        summary: {
          en: '350-meter elevated sandstone avenue lined with seven-headed Naga balustrades, flanked by two freestanding libraries and twin rectangular reflection pools.',
          km: 'ស្ពានហាលថ្មភក់ប្រវែង ៣៥០ ម៉ែត្រ អមដោយបង្កាន់ដៃនាគក្បាលប្រាំពីរ បណ្ណាល័យពីរ និងស្រះទឹកភ្លោះ។',
        },
        architecturalNote: {
          en: 'The northern pond frames the classic sunrise silhouette of the five lotus-bud towers.',
          km: 'ស្រះទឹកខាងជើងឆ្លុះបង្ហាញប្រាង្គទាំងប្រាំយ៉ាងស្រស់ស្អាតនៅពេលថ្ងៃរះ។',
        },
      },
      {
        id: 'aw-libraries',
        code: '4',
        xPct: 44,
        yPct: 30,
        coordinates: [103.8651, 13.4133],
        kind: 'library',
        name: { en: 'Northern & Southern Libraries', km: 'បណ្ណាល័យខាងជើង និងខាងត្បូង' },
        summary: {
          en: 'Twin cruciform sandstone pavilions set symmetrically on elevated plinths between the outer enclosure and the central temple platform.',
          km: 'បណ្ណាល័យថ្មភក់រាងជើងក្អែកពីរសង់ស៊ីមេទ្រីគ្នាលើខឿនខ្ពស់។',
        },
        architecturalNote: {
          en: 'Thought by scholars to have housed sacred palm-leaf manuscripts or ritual fire paraphernalia.',
          km: 'អ្នកស្រាវជ្រាវសន្និដ្ឋានថាជាកន្លែងរក្សាគម្ពីរ ឬគ្រឿងសក្ការៈពិធីសាសនា។',
        },
      },
      {
        id: 'aw-relief-gallery',
        code: '5',
        xPct: 60,
        yPct: 68,
        coordinates: [103.8669, 13.4117],
        kind: 'relief',
        name: { en: 'Outer Bas-Relief Galleries (~600 m)', km: 'ថែវចម្លាក់លៀនខាងក្រៅ (~៦០០ ម៉ែត្រ)' },
        summary: {
          en: 'Eight continuous carved sandstone narrative panels encircling the third enclosure: Battle of Kurukshetra, Army of Suryavarman II, Heaven & Hell, Churning of the Ocean of Milk, and Ramayana epics.',
          km: 'ផ្ទាំងចម្លាក់លៀនជាប់គ្នាប្រវែងប្រមាណ ៦០០ ម៉ែត្រ រៀបរាប់ពីកូរសមុទ្រទឹកដោះ កងទ័ពព្រះបាទសូរ្យវរ្ម័នទី២ ឋានសួគ៌-នរក និងរឿងរាមកេរ្តិ៍។',
        },
        architecturalNote: {
          en: 'Intended to be read counter-clockwise (prasavya) in alignment with the temple’s western orientation.',
          km: 'រចនាឡើងសម្រាប់ទស្សនាបញ្ច្រាសទ្រនិចនាឡិកាស្របតាមទិសខាងលិច។',
        },
      },
      {
        id: 'aw-cruciform',
        code: '6',
        xPct: 57,
        yPct: 50,
        coordinates: [103.8662, 13.4125],
        kind: 'courtyard',
        name: { en: 'Preah Poan (Gallery of a Thousand Buddhas)', km: 'ព្រះពាន់ (ថែវព្រះពុទ្ធមួយពាន់)' },
        summary: {
          en: 'Cruciform cloister with four sunken basins connecting the third and second enclosures, where post-Angkorian pilgrims dedicated Buddhist statues and Middle Khmer inscriptions (IMA).',
          km: 'ថែវរាងកាកបាទមានស្រះទឹកបួន ជាកន្លែងដែលពុទ្ធសាសនិកសម័យក្រោយអង្គរតម្កល់ព្រះពុទ្ធបដិមា និងចារសិលាចារឹកខ្មែរកណ្ដាល។',
        },
        architecturalNote: {
          en: 'Contains dozens of 16th–18th century Middle Khmer votive inscriptions (Inscriptions Modernes d’Angkor).',
          km: 'មានសិលាចារឹកខ្មែរកណ្ដាលសតវត្សទី១៦–១៨ ជាច្រើនផ្ទាំង។',
        },
      },
      {
        id: 'aw-bakan',
        code: '7',
        xPct: 75,
        yPct: 50,
        coordinates: [103.8670, 13.4125],
        kind: 'tower',
        name: { en: 'Bakan Upper Sanctuary & Central Quincunx (65 m)', km: 'ប្រាសាទបាកាណ និងប្រាង្គទាំងប្រាំ (៦៥ ម៉ែត្រ)' },
        summary: {
          en: 'Steeply elevated 13-meter sandstone platform crowned by five lotus-bud prasat towers arranged in a quincunx representing the five peaks of Mount Meru.',
          km: 'ខឿនខ្ពស់បំផុតមានប្រាង្គរាងផ្កាឈូកទាំងប្រាំ តំណាងឱ្យកំពូលភ្នំព្រះសុមេរុ។',
        },
        architecturalNote: {
          en: 'Originally enshrined a golden/sandstone Vishnu image; later converted into a Theravada Buddhist sanctuary with four standing Buddhas.',
          km: 'ដើមឡើយឧទ្ទិសដល់ព្រះវិស្ណុ ក្រោយមកក្លាយជាទីសក្ការៈព្រះពុទ្ធសាសនាថេរវាទ។',
        },
      },
    ],
    sourceIds: ['src-unesco', 'src-apsara'],
  },
  bayon: {
    landmarkId: 'bayon',
    name: { en: 'Bayon Temple (Center of Angkor Thom)', km: 'ប្រាសាទបាយ័ន (កណ្ដាលអង្គរធំ)' },
    orientation: { en: 'Faces East', km: 'បែរមុខទៅទិសខាងកើត' },
    dimensionsLabel: { en: 'Outer gallery: 160 m × 140 m', km: 'ថែវខាងក្រៅ៖ ១៦០ ម × ១៤០ ម' },
    constructionPeriod: { en: 'Late 12th – early 13th century CE', km: 'ចុងសតវត្សទី១២ – ដើមសតវត្សទី១៣' },
    patron: { en: 'King Jayavarman VII', km: 'ព្រះបាទជ័យវរ្ម័នទី៧' },
    schematicDisclaimer: {
      en: 'Educational schematic plan based on EFEO/JSA architectural documentation of Bayon.',
      km: 'ប្លង់គំនូសអប់រំផ្អែកលើឯកសារស្ថាបត្យកម្មប្រាសាទបាយ័ន។',
    },
    planLayout: 'bayon',
    zones: [
      {
        id: 'by-east-terrace',
        code: '1',
        xPct: 84,
        yPct: 50,
        coordinates: [103.8599, 13.4413],
        kind: 'causeway',
        name: { en: 'Eastern Approach Terrace', km: 'ព្រះលានចូលខាងកើត' },
        summary: {
          en: 'Ceremonial eastern entrance framed by Naga balustrades and guardian lions facing Angkor Thom’s Victory Gate axis.',
          km: 'ផ្លូវចូលពិធីការខាងកើតអមដោយបង្កាន់ដៃនាគ និងរូបតោការពារ។',
        },
        architecturalNote: {
          en: 'Aligned precisely with the geometric center of the 9 km² walled city of Angkor Thom.',
          km: 'ស្ថិតចំចំណុចកណ្ដាលភូមិសាស្ត្រនៃក្រុងអង្គរធំទំហំ ៩ គ.ម²។',
        },
      },
      {
        id: 'by-outer-reliefs',
        code: '2',
        xPct: 52,
        yPct: 76,
        coordinates: [103.8589, 13.4408],
        kind: 'relief',
        name: { en: 'Outer Gallery Historical & Daily Life Reliefs', km: 'ថែវចម្លាក់ប្រវត្តិសាស្ត្រ និងជីវភាពប្រជាជន' },
        summary: {
          en: 'Celebrated bas-reliefs depicting the naval battle on Tonle Sap, Khmer-Cham campaigns, market stalls, cockfights, fishing, childbirth, and architectural workshops.',
          km: 'ចម្លាក់លៀនបង្ហាញពីសង្គ្រាមជើងទឹកលើបឹងទន្លេសាប ជីវភាពផ្សារ ការនេសាទ និងសិប្បកម្មខ្មែរសម័យអង្គរ។',
        },
        architecturalNote: {
          en: 'Unmatched primary visual archive of everyday 12th-century Cambodian life.',
          km: 'ជាឯកសាររូបភាពប្រវត្តិសាស្ត្រដ៏មានតម្លៃអំពីជីវភាពខ្មែរសតវត្សទី១២។',
        },
      },
      {
        id: 'by-face-towers',
        code: '3',
        xPct: 50,
        yPct: 48,
        coordinates: [103.8589, 13.4413],
        kind: 'tower',
        name: { en: 'Upper Terrace & 37–54 Serene Face Towers', km: 'ជាន់ខាងលើ និងប្រាង្គមុខព្រហ្ម' },
        summary: {
          en: 'Labyrinthine third level crowned by scores of sandstone towers each sculpted with four serene smiling faces gazing toward the cardinal directions (associated with Avalokiteshvara / royal compassion).',
          km: 'ជាន់ទី៣ មានប្រាង្គថ្មភក់ឆ្លាក់មុខញញឹមស្ងប់ស្ងាត់បែរទៅទិសទាំងបួន តំណាងឱ្យព្រហ្មវិហារធម៌ និងព្រះពោធិសត្វលោកេស្វរៈ។',
        },
        architecturalNote: {
          en: '37 towers survive in substantial form today out of an estimated ~49–54 original towers.',
          km: 'ប្រាង្គប្រមាណ ៣៧ នៅគង់វង្សច្បាស់លាស់នាពេលបច្ចុប្បន្ន។',
        },
      },
      {
        id: 'by-central-massif',
        code: '4',
        xPct: 48,
        yPct: 52,
        coordinates: [103.8589, 13.4413],
        kind: 'tower',
        name: { en: 'Circular Central Sanctuary Massif (43 m)', km: 'ប្រាង្គកណ្ដាលរាងមូល (៤៣ ម៉ែត្រ)' },
        summary: {
          en: 'Unlike rectangular Hindu temples, Bayon’s central tower rises from an unusual circular core that originally housed the monumental 3.6-meter Naga-sheltered Buddha discovered in 1933.',
          km: 'ប្រាង្គកណ្ដាលរាងមូលដ៏ពិសេស ដែលដើមឡើយតម្កល់ព្រះពុទ្ធបដិមាប្រក់នាគកម្ពស់ ៣,៦ ម៉ែត្រ។',
        },
        architecturalNote: {
          en: 'Reconstructed in multiple building phases during Jayavarman VII’s reign.',
          km: 'ត្រូវបានកែសម្រួល និងសាងសង់ជាច្រើនដំណាក់កាលក្នុងរាជ្យព្រះបាទជ័យវរ្ម័នទី៧។',
        },
      },
    ],
    sourceIds: ['src-unesco', 'src-apsara'],
  },
  'preah-vihear-temple': {
    landmarkId: 'preah-vihear-temple',
    name: { en: 'Prasat Preah Vihear Cliff Complex', km: 'ប្រាសាទព្រះវិហារលើកំពូលភ្នំដងរែក' },
    orientation: { en: 'North–South 800 m stepped axial ascent', km: 'សង់តាមអ័ក្សជើង–ត្បូង ប្រវែង ៨០០ ម៉ែត្រ' },
    dimensionsLabel: { en: '800 m axial length · 525 m promontory elevation', km: 'ប្រវែង ៨០០ ម · កម្ពស់ពើងភ្នំ ៥២៥ ម' },
    constructionPeriod: { en: '9th – 12th century CE', km: 'សតវត្សទី៩ – ទី១២' },
    patron: { en: 'Yasovarman I, Suryavarman I & Suryavarman II', km: 'ព្រះបាទយសោវរ្ម័នទី១ សូរ្យវរ្ម័នទី១ និងទី២' },
    schematicDisclaimer: {
      en: 'Educational axial diagram based on UNESCO World Heritage inscription dossier (2008).',
      km: 'ប្លង់គំនូសអប់រំផ្អែកលើឯកសារចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO (២០០៨)។',
    },
    planLayout: 'preah-vihear',
    zones: [
      {
        id: 'pv-naga-stair',
        code: '1',
        xPct: 16,
        yPct: 50,
        coordinates: [104.6801, 14.3965],
        kind: 'causeway',
        name: { en: 'Grand Northern Stairway & Gopura V', km: 'ជណ្ដើរធំខាងជើង និងគោបុរៈទី៥' },
        summary: {
          en: 'Monumental 162-step sandstone ascent guarded by seven-headed Nagas leading to cruciform Gopura V.',
          km: 'ជណ្ដើរថ្មភក់ដ៏ធំអមដោយនាគក្បាលប្រាំពីរ ឡើងទៅគោបុរៈទី៥។',
        },
        architecturalNote: {
          en: 'Retains faint traces of original red-lacquer paint on sandstone lintels.',
          km: 'នៅមានស្លាកស្នាមពណ៌ក្រហមបុរាណលើផ្ដែថ្មភក់។',
        },
      },
      {
        id: 'pv-gopura-3',
        code: '2',
        xPct: 50,
        yPct: 50,
        coordinates: [104.6801, 14.3935],
        kind: 'gopura',
        name: { en: 'Gopura III & Royal Palace Pavilions', km: 'គោបុរៈទី៣ និងសាលព្រះរាជដំណាក់' },
        summary: {
          en: 'The largest pavilion complex on the mountain, flanked by long halls used as royal resting quarters and ritual storerooms.',
          km: 'សំណង់គោបុរៈធំជាងគេលើភ្នំ អមដោយសាលវែងៗសម្រាប់ព្រះមហាក្សត្រគង់សម្រាក។',
        },
        architecturalNote: {
          en: 'Features fine Khleang and Baphuon style pediments carved directly in local Dângrêk sandstone.',
          km: 'មានហោជាងចម្លាក់រចនាបថឃ្លាំង និងបាពួន។',
        },
      },
      {
        id: 'pv-sanctuary',
        code: '3',
        xPct: 84,
        yPct: 50,
        coordinates: [104.6801, 14.3905],
        kind: 'tower',
        name: { en: 'Central Sanctuary & Pey Tadi Cliff Promontory', km: 'ប្រាសាទកណ្ដាល និងពើងតាឌី' },
        summary: {
          en: 'Dedicated to Shiva as Shikhareshvara ("Lord of the Summit"), overlooking a sheer 500-meter escarpment drop across the northern Cambodian plains.',
          km: 'ឧទ្ទិសដល់ព្រះសិវៈ (សិខរេស្វរៈ) ស្ថិតលើចំណោតថ្មកម្ពស់ជាង ៥០០ ម៉ែត្រ មើលឃើញវាលទំនាបកម្ពុជាភាគខាងជើង។',
        },
        architecturalNote: {
          en: 'Inscribed as a UNESCO World Heritage Site in July 2008.',
          km: 'ចុះបញ្ជីជាបេតិកភណ្ឌពិភពលោក UNESCO នៅខែកក្កដា ឆ្នាំ២០០៨។',
        },
      },
    ],
    sourceIds: ['src-unesco'],
  },
  'koh-ker': {
    landmarkId: 'koh-ker',
    name: { en: 'Koh Ker (Lingapura) — Prasat Thom', km: 'ក្រុមប្រាសាទកោះកេរ — ប្រាសាទធំ' },
    orientation: { en: 'Faces West-Southwest', km: 'បែរមុខទៅទិសខាងលិចឈៀងត្បូង' },
    dimensionsLabel: { en: '7-tier pyramid: 55 m base · 36 m height', km: 'ប្រាសាទប្រាង្គ ៧ ជាន់៖ បាត ៥៥ ម · កម្ពស់ ៣៦ ម' },
    constructionPeriod: { en: '928 – 944 CE (Jayavarman IV)', km: 'គ.ស. ៩២៨ – ៩៤៤ (ព្រះបាទជ័យវរ្ម័នទី៤)' },
    patron: { en: 'King Jayavarman IV', km: 'ព្រះបាទជ័យវរ្ម័នទី៤' },
    schematicDisclaimer: {
      en: 'Educational schematic plan based on UNESCO World Heritage dossier (inscribed 2023).',
      km: 'ប្លង់គំនូសអប់រំផ្អែកលើឯកសារបេតិកភណ្ឌពិភពលោក UNESCO (២០២៣)។',
    },
    planLayout: 'koh-ker',
    zones: [
      {
        id: 'kk-rahal',
        code: '1',
        xPct: 20,
        yPct: 50,
        coordinates: [104.5345, 13.7815],
        kind: 'moat',
        name: { en: 'Rahal Reservoir & Outer Enclosure', km: 'ស្រះរហាល និងកំពែងខាងក្រៅ' },
        summary: {
          en: 'Rock-cut 1,200 m × 560 m reservoir engineered into the sandstone bedrock to sustain the imperial capital of Chok Gargyar.',
          km: 'បារាយណ៍រហាលទំហំ ១,២០០ ម × ៥៦០ ម ជីកចូលក្នុងស្រទាប់ថ្មភក់សម្រាប់ផ្គត់ផ្គង់ទឹករាជធានី។',
        },
        architecturalNote: {
          en: 'Part of a planned 81 km² urban heritage complex with over 100 monuments.',
          km: 'ផ្នែកមួយនៃរាជធានីបុរាណទំហំ ៨១ គ.ម² ដែលមានប្រាសាទជាង ១០០។',
        },
      },
      {
        id: 'kk-red-temple',
        code: '2',
        xPct: 50,
        yPct: 50,
        coordinates: [104.5372, 13.7831],
        kind: 'gopura',
        name: { en: 'Prasat Krahom (Red Brick Gateway)', km: 'ប្រាសាទក្រហម (ខ្លោងទ្វារឥដ្ឋក្រហម)' },
        summary: {
          en: 'Towering brick gopura that once housed a colossal five-headed dancing Shiva sculpture standing over 4 meters tall.',
          km: 'ខ្លោងទ្វារឥដ្ឋក្រហមដ៏ធំ ដែលដើមឡើយតម្កល់រូបបដិមាព្រះសិវៈរាំកម្ពស់ជាង ៤ ម៉ែត្រ។',
        },
        architecturalNote: {
          en: 'Koh Ker inaugurated bold, dynamic, monumental sculpture in the round.',
          km: 'រចនាបថកោះកេរល្បីល្បាញដោយសារចម្លាក់បដិមាធំៗ និងមានចលនារស់រវើក។',
        },
      },
      {
        id: 'kk-prang',
        code: '3',
        xPct: 80,
        yPct: 50,
        coordinates: [104.5396, 13.7835],
        kind: 'tower',
        name: { en: 'Prang Seven-Tiered Sandstone Pyramid (36 m)', km: 'ប្រាសាទប្រាង្គ ៧ ជាន់ (កម្ពស់ ៣៦ ម៉ែត្រ)' },
        summary: {
          en: 'Unique 7-tiered stepped sandstone pyramid rising 36 meters above the surrounding dry forest, crowned by a colossal linga pedestal dedicated to Tribhuvaneshvara.',
          km: 'ប្រាសាទរាងពីរ៉ាមីតថ្មភក់ ៧ ជាន់តែមួយគត់នៅកម្ពុជា មានកម្ពស់ ៣៦ ម៉ែត្រ ឧទ្ទិសដល់ព្រះសិវៈត្រីភូវនេស្វរៈ។',
        },
        architecturalNote: {
          en: 'Inscribed as Cambodia’s fourth UNESCO World Heritage Site in September 2023.',
          km: 'ចុះបញ្ជីជាបេតិកភណ្ឌពិភពលោក UNESCO នៅខែកញ្ញា ឆ្នាំ២០២៣។',
        },
      },
    ],
    sourceIds: ['src-unesco'],
  },
};
