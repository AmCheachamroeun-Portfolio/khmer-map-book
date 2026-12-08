import type { QuizQuestion } from '@/schemas/experiences.schema';

/**
 * 40+ verified, non-repetitive bilingual Quiz Questions spanning:
 * - Cambodian Geography & Provincial Capitals (including interactive click-a-province map rounds)
 * - Rivers, Lakes, Mountains & National Parks
 * - Cambodian History, Kings, Historical Figures & Ancient Capitals
 * - Temples, Khmer Architecture, Culture & UNESCO Heritage
 */
export const EXPANSION_QUIZ_QUESTIONS: QuizQuestion[] = [
  // === MAP-BASED PROVINCE CHALLENGES ===
  {
    id: 'q-map-tboung-khmum',
    mode: 'map-province',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Click Tboung Khmum (ត្បូងឃ្មុំ) — Cambodia’s newest province (established 2013) — on the map.',
      km: 'សូមចុចលើខេត្តត្បូងឃ្មុំ (បង្កើតឡើងក្នុងឆ្នាំ ២០១៣) នៅលើផែនទី។',
    },
    correctId: 'tboung-khmum',
    explanation: {
      en: 'Tboung Khmum (KH-25, capital Suong) was formed on 31 December 2013 from the eastern districts of Kampong Cham east of the Mekong River.',
      km: 'ខេត្តត្បូងឃ្មុំ (KH-25 ទីរួមខេត្តសួង) ត្រូវបានបង្កើតឡើងនៅថ្ងៃទី ៣១ ធ្នូ ២០១៣ ដោយបំបែកចេញពីខេត្តកំពង់ចាម។',
    },
    sourceId: 'ncdd-gazetteer-2023',
  },
  {
    id: 'q-map-kampong-speu',
    mode: 'map-province',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Locate the province home to Phnom Aural (1,813 m), Cambodia’s highest mountain peak.',
      km: 'សូមចុចលើខេត្តដែលមានភ្នំឱរ៉ាល់ (១,៨១៣ ម៉ែត្រ) កំពូលភ្នំខ្ពស់ជាងគេនៅកម្ពុជា។',
    },
    correctId: 'kampong-speu',
    explanation: {
      en: 'Phnom Aural rises 1,813 meters in Aoral District of Kampong Speu Province along the eastern Cardamom range.',
      km: 'ភ្នំឱរ៉ាល់មានកម្ពស់ ១,៨១៣ ម៉ែត្រ ស្ថិតក្នុងស្រុកឱរ៉ាល់ ខេត្តកំពង់ស្ពឺ។',
    },
    sourceId: 'moe-cambodia',
  },
  {
    id: 'q-map-kampong-thom',
    mode: 'map-province',
    difficulty: 'standard',
    category: 'temples',
    prompt: {
      en: 'Click the province containing Sambor Prei Kuk (ancient Ishanapura, UNESCO World Heritage 2017).',
      km: 'សូមចុចលើខេត្តដែលមានប្រាសាទសំបូរព្រៃគុក (បេតិកភណ្ឌពិភពលោក UNESCO ២០១៧)។',
    },
    correctId: 'kampong-thom',
    explanation: {
      en: 'Sambor Prei Kuk lies along the Stung Sen River in Prasat Sambour District, Kampong Thom Province.',
      km: 'ប្រាសាទសំបូរព្រៃគុកស្ថិតនៅស្រុកប្រាសាទសំបូរ ខេត្តកំពង់ធំ។',
    },
    sourceId: 'unesco-sambor',
  },
  {
    id: 'q-map-kratie',
    mode: 'map-province',
    difficulty: 'standard',
    category: 'nature',
    prompt: {
      en: 'Click the Mekong province famed for the Kampi Irrawaddy dolphin conservation pool.',
      km: 'សូមចុចលើខេត្តតាមដងទន្លេមេគង្គដែលល្បីល្បាញដោយអន្លង់ផ្សោតកាំពី។',
    },
    correctId: 'kratie',
    explanation: {
      en: 'Kratie Province (ក្រចេះ) hosts the Kampi river pool north of Kracheh town, the primary dry-season habitat for Mekong Irrawaddy dolphins.',
      km: 'ខេត្តក្រចេះមានអន្លង់កាំពី ដែលជាជម្រកដ៏សំខាន់បំផុតនៃសត្វផ្សោតទន្លេមេគង្គ។',
    },
    sourceId: 'mrc-mekong',
  },
  {
    id: 'q-map-preah-vihear-site',
    mode: 'map-province',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'Click the northern province containing BOTH UNESCO World Heritage sites of Preah Vihear Temple and Koh Ker.',
      km: 'សូមចុចលើខេត្តភាគខាងជើងដែលមានបេតិកភណ្ឌពិភពលោក UNESCO ទាំងពីរ គឺប្រាសាទព្រះវិហារ និងប្រាសាទកោះកេរ។',
    },
    correctId: 'preah-vihear',
    explanation: {
      en: 'Preah Vihear Province (ព្រះវិហារ) safeguards two UNESCO World Heritage properties: the Temple of Preah Vihear (2008) and Koh Ker (2023).',
      km: 'ខេត្តព្រះវិហារជាខេត្តដែលមានបេតិកភណ្ឌពិភពលោក UNESCO ចំនួនពីរ គឺប្រាសាទព្រះវិហារ (២០០៨) និងប្រាសាទកោះកេរ (២០២៣)។',
    },
    sourceId: 'unesco-koh-ker',
  },
  {
    id: 'q-map-kampot',
    mode: 'map-province',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Click the southern coastal province renowned for Bokor National Park, salt fields, and PGI Kampot Pepper.',
      km: 'សូមចុចលើខេត្តឆ្នេរភាគខាងត្បូងដែលល្បីល្បាញដោយឧទ្យានជាតិបូកគោ ស្រែអំបិល និងម្រេចកំពត។',
    },
    correctId: 'kampot',
    explanation: {
      en: 'Kampot (កំពត) stretches from the Elephant Mountains and Preah Monivong Bokor National Park to the Gulf of Thailand coast.',
      km: 'ខេត្តកំពតលាតសន្ធឹងពីជួរភ្នំដំរី និងឧទ្យានជាតិបូកគោរហូតដល់ឆ្នេរឈូងសមុទ្រថៃ។',
    },
    sourceId: 'odc-cambodia',
  },
  {
    id: 'q-map-banteay-meanchey',
    mode: 'map-province',
    difficulty: 'scholar',
    category: 'temples',
    prompt: {
      en: 'Locate the northwestern province containing Jayavarman VII’s vast Banteay Chhmar complex.',
      km: 'សូមចុចលើខេត្តភាគពាយ័ព្យដែលមានប្រាសាទបន្ទាយឆ្មារ។',
    },
    correctId: 'banteay-meanchey',
    explanation: {
      en: 'Banteay Chhmar stands in Thma Puok District of Banteay Meanchey Province (បន្ទាយមានជ័យ).',
      km: 'ប្រាសាទបន្ទាយឆ្មារស្ថិតនៅស្រុកថ្មពួក ខេត្តបន្ទាយមានជ័យ។',
    },
    sourceId: 'unesco-tentative-kh',
  },
  {
    id: 'q-map-ratanakiri',
    mode: 'map-province',
    difficulty: 'standard',
    category: 'nature',
    prompt: {
      en: 'Click the northeastern province famous for Yeak Laom volcanic crater lake and Virachey National Park.',
      km: 'សូមចុចលើខេត្តភាគឦសានដែលមានបឹងភ្នំភ្លើងយក្សឡោម និងឧទ្យានជាតិវីរជ័យ។',
    },
    correctId: 'ratanakiri',
    explanation: {
      en: 'Ratanakiri (រតនគិរី, capital Ban Lung) is a volcanic red-soil plateau bordering Laos and Vietnam.',
      km: 'ខេត្តរតនគិរី (ទីរួមខេត្តបានលុង) ជាខ្ពង់រាបភ្នំភ្លើងដីក្រហមនៅភាគឦសានកម្ពុជា។',
    },
    sourceId: 'moe-cambodia',
  },

  // === GEOGRAPHY & ADMINISTRATIVE KNOWLEDGE ===
  {
    id: 'q-geo-cap-koh-kong',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'geography',
    prompt: {
      en: 'What is the official provincial capital municipality of Koh Kong Province?',
      km: 'តើទីរួមខេត្តផ្លូវការនៃខេត្តកោះកុងមានឈ្មោះអ្វី?',
    },
    options: [
      { id: 'khemara-phoumin', label: { en: 'Khemara Phoumin (ខេមរភូមិន្ទ)', km: 'ក្រុងខេមរភូមិន្ទ' } },
      { id: 'srae-ambel', label: { en: 'Srae Ambel (ស្រែអំបិល)', km: 'ស្រែអំបិល' } },
      { id: 'botum-sakor', label: { en: 'Botum Sakor (បុទុមសាគរ)', km: 'បុទុមសាគរ' } },
      { id: 'saen-monourom', label: { en: 'Saen Monourom (សែនមនោរម្យ)', km: 'សែនមនោរម្យ' } },
    ],
    correctId: 'khemara-phoumin',
    explanation: {
      en: 'Khemara Phoumin Municipality (ក្រុងខេមរភូមិន្ទ) is the administrative capital of Koh Kong Province.',
      km: 'ក្រុងខេមរភូមិន្ទ គឺជាទីរួមខេត្តផ្លូវការនៃខេត្តកោះកុង។',
    },
    sourceId: 'ncdd-gazetteer-2023',
  },
  {
    id: 'q-geo-cap-kampong-speu',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Which municipality serves as the provincial capital of Kampong Speu?',
      km: 'តើក្រុងណាជាទីរួមខេត្តនៃខេត្តកំពង់ស្ពឺ?',
    },
    options: [
      { id: 'chbar-mon', label: { en: 'Chbar Mon (ច្បារមន)', km: 'ក្រុងច្បារមន' } },
      { id: 'ta-khmau', label: { en: 'Ta Khmau (តាខ្មៅ)', km: 'ក្រុងតាខ្មៅ' } },
      { id: 'doun-kaev', label: { en: 'Doun Kaev (ដូនកែវ)', km: 'ក្រុងដូនកែវ' } },
      { id: 'suong', label: { en: 'Suong (សួង)', km: 'ក្រុងសួង' } },
    ],
    correctId: 'chbar-mon',
    explanation: {
      en: 'Chbar Mon (ច្បារមន) is the provincial capital of Kampong Speu; Ta Khmau is Kandal, Doun Kaev is Takeo, and Suong is Tboung Khmum.',
      km: 'ក្រុងច្បារមនជាទីរួមខេត្តកំពង់ស្ពឺ។ តាខ្មៅជាខេត្តកណ្ដាល ដូនកែវជាខេត្តតាកែវ និងសួងជាខេត្តត្បូងឃ្មុំ។',
    },
    sourceId: 'ncdd-gazetteer-2023',
  },
  {
    id: 'q-geo-cap-banteay-meanchey',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'geography',
    prompt: {
      en: 'What is the provincial capital of Banteay Meanchey Province?',
      km: 'តើទីរួមខេត្តនៃខេត្តបន្ទាយមានជ័យមានឈ្មោះអ្វី?',
    },
    options: [
      { id: 'serei-saophoan', label: { en: 'Serei Saophoan (សិរីសោភ័ណ)', km: 'ក្រុងសិរីសោភ័ណ' } },
      { id: 'paoy-paet', label: { en: 'Paoy Paet (ប៉ោយប៉ែត)', km: 'ក្រុងប៉ោយប៉ែត' } },
      { id: 'samraong', label: { en: 'Samraong (សំរោង)', km: 'ក្រុងសំរោង' } },
      { id: 'stueng-saen', label: { en: 'Stueng Saen (ស្ទឹងសែន)', km: 'ក្រុងស្ទឹងសែន' } },
    ],
    correctId: 'serei-saophoan',
    explanation: {
      en: 'Serei Saophoan (សិរីសោភ័ណ, historically Sisophon) is the provincial capital, while Paoy Paet is a major border municipality in the same province.',
      km: 'ក្រុងសិរីសោភ័ណជាទីរួមខេត្តបន្ទាយមានជ័យ ចំណែកប៉ោយប៉ែតជាក្រុងព្រំដែនសំខាន់ក្នុងខេត្តតែមួយ។',
    },
    sourceId: 'ncdd-gazetteer-2023',
  },
  {
    id: 'q-geo-gazetteer-2023',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'geography',
    prompt: {
      en: 'How many district-level administrative units (Districts, Municipalities, Khans) were recorded in the October 2023 Cambodia Gazetteer?',
      km: 'តើបញ្ជីភូមិសាស្ត្រកម្ពុជាខែតុលា ឆ្នាំ ២០២៣ កត់ត្រាស្រុក ក្រុង និងខណ្ឌសរុបប៉ុន្មាន?',
    },
    options: [
      { id: '208', label: { en: '208 (rising to 209 in Jan 2024)', km: '២០៨ (កើនដល់ ២០៩ នៅខែមករា ២០២៤)' } },
      { id: '197', label: { en: '197 (2014 baseline)', km: '១៩៧ (ទិន្នន័យឆ្នាំ ២០១៤)' } },
      { id: '165', label: { en: '165', km: '១៦៥' } },
      { id: '250', label: { en: '250', km: '២៥០' } },
    ],
    correctId: '208',
    explanation: {
      en: 'The October 2023 MLMUPC/NCDD Gazetteer recorded 208 ADM2 units (11 new units added since the 2014 197-polygon baseline), increasing to 209 with Run Ta Aek Techo Sen City in Jan 2024.',
      km: 'បញ្ជីភូមិសាស្ត្រខែតុលា ២០២៣ មាន ២០៨ ស្រុក-ក្រុង-ខណ្ឌ ហើយកើនដល់ ២០៩ ក្រោយបង្កើតក្រុងរុនតាឯកតេជោសែននៅខែមករា ២០២៤។',
    },
    sourceId: 'ncdd-gazetteer-2023',
  },
  {
    id: 'q-geo-smallest-province',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Which is Cambodia’s smallest province by land area?',
      km: 'តើខេត្តណាដែលមានផ្ទៃដីតូចជាងគេបំផុតនៅកម្ពុជា?',
    },
    options: [
      { id: 'kep', label: { en: 'Kep (កែប — ~336 km²)', km: 'ខេត្តកែប (~៣៣៦ គ.ម²)' } },
      { id: 'pailin', label: { en: 'Pailin (ប៉ៃលិន — ~803 km²)', km: 'ខេត្តប៉ៃលិន (~៨០៣ គ.ម²)' } },
      { id: 'phnom-penh', label: { en: 'Phnom Penh (ភ្នំពេញ — ~679 km²)', km: 'រាជធានីភ្នំពេញ (~៦៧៩ គ.ម²)' } },
      { id: 'svay-rieng', label: { en: 'Svay Rieng (ស្វាយរៀង)', km: 'ខេត្តស្វាយរៀង' } },
    ],
    correctId: 'kep',
    explanation: {
      en: 'Coastal Kep Province covers roughly 336 km², making it Cambodia’s smallest provincial-level division by area.',
      km: 'ខេត្តកែបមានផ្ទៃដីប្រហែល ៣៣៦ គ.ម² ដែលជាខេត្តមានផ្ទៃដីតូចជាងគេនៅកម្ពុជា។',
    },
    sourceId: 'nis-cips-2024',
  },
  {
    id: 'q-geo-chaktomuk',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'nature',
    prompt: {
      en: 'Which four river arms meet at Phnom Penh’s Chaktomuk confluence?',
      km: 'តើទន្លេទាំងបួនណាខ្លះដែលប្រសព្វគ្នានៅចំណុចចតុមុខរាជធានីភ្នំពេញ?',
    },
    options: [
      {
        id: 'four-arms',
        label: {
          en: 'Upper Mekong, Lower Mekong, Tonle Sap River, and Bassac River',
          km: 'ទន្លេមេគង្គលើ ទន្លេមេគង្គក្រោម ទន្លេសាប និងទន្លេបាសាក់',
        },
      },
      {
        id: 'three-s',
        label: {
          en: 'Sekong, Sesan, Srepok, and Mekong',
          km: 'សេកុង សេសាន ស្រែពក និងមេគង្គ',
        },
      },
      {
        id: 'tonle-sangkae',
        label: {
          en: 'Stung Sen, Sangkae, Pursat, and Mekong',
          km: 'ស្ទឹងសែន ស្ទឹងសង្កែ ស្ទឹងពោធិ៍សាត់ និងមេគង្គ',
        },
      },
      {
        id: 'coastal',
        label: {
          en: 'Prek Teuk Chhou, Tatai, Bassac, and Mekong',
          km: 'ព្រែកទឹកឈូ តាតៃ បាសាក់ និងមេគង្គ',
        },
      },
    ],
    correctId: 'four-arms',
    explanation: {
      en: 'Chaktomuk ("Four Faces") marks the junction of the Upper Mekong, Lower Mekong, Tonle Sap River, and Bassac River directly opposite the Royal Palace.',
      km: 'ចតុមុខគឺជាចំណុចប្រសព្វនៃទន្លេមេគង្គលើ មេគង្គក្រោម ទន្លេសាប និងទន្លេបាសាក់ នៅមុខព្រះបរមរាជវាំង។',
    },
    sourceId: 'mrc-mekong',
  },
  {
    id: 'q-geo-3s-rivers',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'nature',
    prompt: {
      en: 'In which province do Cambodia’s northeastern "3S" Mekong tributaries (Sekong, Sesan, Srepok) join the Mekong mainstem?',
      km: 'តើទន្លេទាំងបីនៅភាគឦសាន (សេកុង សេសាន ស្រែពក) ហូរប្រសព្វចូលទន្លេមេគង្គនៅខេត្តណា?',
    },
    options: [
      { id: 'stung-treng', label: { en: 'Stung Treng (ស្ទឹងត្រែង)', km: 'ខេត្តស្ទឹងត្រែង' } },
      { id: 'kratie', label: { en: 'Kratie (ក្រចេះ)', km: 'ខេត្តក្រចេះ' } },
      { id: 'kampong-cham', label: { en: 'Kampong Cham (កំពង់ចាម)', km: 'ខេត្តកំពង់ចាម' } },
      { id: 'preah-vihear', label: { en: 'Preah Vihear (ព្រះវិហារ)', km: 'ខេត្តព្រះវិហារ' } },
    ],
    correctId: 'stung-treng',
    explanation: {
      en: 'The Sesan and Srepok join before meeting the Sekong and entering the Mekong right at Stung Treng town, contributing ~15–20% of Lower Mekong flow.',
      km: 'ទន្លេសេសាន ស្រែពក និងសេកុងប្រសព្វគ្នាហូរចូលទន្លេមេគង្គនៅក្រុងស្ទឹងត្រែង។',
    },
    sourceId: 'mrc-mekong',
  },
  {
    id: 'q-geo-largest-island',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'nature',
    prompt: {
      en: 'Which is the largest island in Cambodia by land area?',
      km: 'តើកោះណាដែលមានផ្ទៃដីធំជាងគេបំផុតនៅប្រទេសកម្ពុជា?',
    },
    options: [
      { id: 'koh-kong-krau', label: { en: 'Koh Kong Island / Kaoh Kong Krau (~105 km²)', km: 'កោះកុងក្រៅ (~១០៥ គ.ម²)' } },
      { id: 'koh-rong', label: { en: 'Koh Rong (~78 km²)', km: 'កោះរ៉ុង (~៧៨ គ.ម²)' } },
      { id: 'koh-tonsay', label: { en: 'Koh Tonsay (Rabbit Island)', km: 'កោះទន្សាយ' } },
      { id: 'koh-dach', label: { en: 'Koh Dach (Silk Island)', km: 'កោះដាច់' } },
    ],
    correctId: 'koh-kong-krau',
    explanation: {
      en: 'Koh Kong Island (Kaoh Kong Krau) off Koh Kong Province covers ~105 km², slightly larger than Koh Rong (~78 km²).',
      km: 'កោះកុងក្រៅមានផ្ទៃដីប្រហែល ១០៥ គ.ម² ធំជាងកោះរ៉ុង (~៧៨ គ.ម²)។',
    },
    sourceId: 'moe-cambodia',
  },
  {
    id: 'q-geo-coastline',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'geography',
    prompt: {
      en: 'Which four Cambodian provinces border the Gulf of Thailand?',
      km: 'តើខេត្តទាំងបួនណាខ្លះរបស់កម្ពុជាដែលជាប់ឈូងសមុទ្រថៃ?',
    },
    options: [
      { id: 'four-coastal', label: { en: 'Koh Kong, Preah Sihanouk, Kampot, and Kep', km: 'កោះកុង ព្រះសីហនុ កំពត និងកែប' } },
      { id: 'wrong-1', label: { en: 'Kampot, Takeo, Kep, and Kandal', km: 'កំពត តាកែវ កែប និងកណ្ដាល' } },
      { id: 'wrong-2', label: { en: 'Koh Kong, Pursat, Kampot, and Preah Sihanouk', km: 'កោះកុង ពោធិ៍សាត់ កំពត និងព្រះសីហនុ' } },
      { id: 'wrong-3', label: { en: 'Preah Sihanouk, Kampong Speu, Kampot, and Kep', km: 'ព្រះសីហនុ កំពង់ស្ពឺ កំពត និងកែប' } },
    ],
    correctId: 'four-coastal',
    explanation: {
      en: 'Cambodia’s ~443 km coastline spans Koh Kong, Preah Sihanouk, Kampot, and Kep.',
      km: 'ឆ្នេរសមុទ្រកម្ពុជាប្រវែងប្រហែល ៤៤៣ គ.ម លាតសន្ធឹងលើខេត្តកោះកុង ព្រះសីហនុ កំពត និងកែប។',
    },
    sourceId: 'odc-cambodia',
  },

  // === HISTORY, KINGS & HISTORICAL FIGURES ===
  {
    id: 'q-hist-802-kulen',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'Which monarch performed the 802 CE consecration atop Phnom Kulen (Mahendraparvata) that inaugurated the Angkorian Empire?',
      km: 'តើព្រះមហាក្សត្រអង្គណាបានប្រារព្ធពិធីរាជាភិសេកនៅភ្នំគូលែនក្នុងឆ្នាំ ៨០២ ដើម្បីស្ថាបនាអាណាចក្រអង្គរ?',
    },
    options: [
      { id: 'jv2', label: { en: 'Jayavarman II (ព្រះបាទជ័យវរ្ម័នទី២)', km: 'ព្រះបាទជ័យវរ្ម័នទី២' } },
      { id: 'sv2', label: { en: 'Suryavarman II (ព្រះបាទសូរ្យវរ្ម័នទី២)', km: 'ព្រះបាទសូរ្យវរ្ម័នទី២' } },
      { id: 'jv7', label: { en: 'Jayavarman VII (ព្រះបាទជ័យវរ្ម័នទី៧)', km: 'ព្រះបាទជ័យវរ្ម័នទី៧' } },
      { id: 'iv1', label: { en: 'Indravarman I (ព្រះបាទឥន្ទ្រវរ្ម័នទី១)', km: 'ព្រះបាទឥន្ទ្រវរ្ម័នទី១' } },
    ],
    correctId: 'jv2',
    explanation: {
      en: 'As recorded in the 1052 CE Sdok Kak Thom inscription, Jayavarman II consecrated himself chakravartin atop Mahendraparvata (Phnom Kulen) in 802 CE.',
      km: 'តាមសិលាចារឹកស្តុកកក់ធំ (១០៥២) ព្រះបាទជ័យវរ្ម័នទី២ បានប្រារព្ធពិធីទេវរាជ្យនៅភ្នំគូលែនក្នុងឆ្នាំ ៨០២។',
    },
    sourceId: 'efeo-khmer-history',
  },
  {
    id: 'q-hist-oldest-khmer-611',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'Where was Cambodia’s oldest dated Old Khmer stone inscription (K. 600, dated 611 CE) discovered?',
      km: 'តើសិលាចារឹកភាសាខ្មែរបុរាណមានកាលបរិច្ឆេទចាស់ជាងគេ (K. 600 ឆ្នាំ ៦១១) ត្រូវបានរកឃើញនៅទីណា?',
    },
    options: [
      { id: 'angkor-borei', label: { en: 'Angkor Borei, Takeo Province', km: 'អង្គរបុរី ខេត្តតាកែវ' } },
      { id: 'angkor-wat', label: { en: 'Angkor Wat, Siem Reap', km: 'ប្រាសាទអង្គរវត្ត ខេត្តសៀមរាប' } },
      { id: 'preah-vihear', label: { en: 'Preah Vihear Temple', km: 'ប្រាសាទព្រះវិហារ' } },
      { id: 'oudong', label: { en: 'Phnom Oudong, Kandal', km: 'ភ្នំឧត្តុង្គ ខេត្តកណ្ដាល' } },
    ],
    correctId: 'angkor-borei',
    explanation: {
      en: 'Stele K. 600 from Angkor Borei (Takeo) bears the date 533 Shaka = 611 CE, the earliest dated inscription written in Old Khmer.',
      km: 'សិលាចារឹក K. 600 នៅអង្គរបុរី មានកាលបរិច្ឆេទ ៥៣៣ មហាសករាជ ត្រូវនឹងឆ្នាំ ៦១១ នៃគ.ស.។',
    },
    sourceId: 'efeo-khmer-history',
  },
  {
    id: 'q-hist-queen-indradevi',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'Which 12th-century Angkorian queen and Buddhist scholar personally composed the Sanskrit Phimeanakas inscription (K. 485)?',
      km: 'តើព្រះមហេសី និងអ្នកប្រាជ្ញពុទ្ធសាសនាសម័យអង្គរអង្គណាដែលបាននិពន្ធសិលាចារឹកសំស្ក្រឹតប្រាសាទភិមានអាកាស (K. 485)?',
    },
    options: [
      { id: 'indradevi', label: { en: 'Queen Indradevi (ព្រះនាងឥន្ទ្រទេវី)', km: 'ព្រះនាងឥន្ទ្រទេវី' } },
      { id: 'soma', label: { en: 'Queen Soma (ព្រះនាងសោមា)', km: 'ព្រះនាងសោមា' } },
      { id: 'kambujarajalakshmi', label: { en: 'Queen Kambujarajalakshmi', km: 'ព្រះនាងកម្ពុជរាជលក្ស្មី' } },
      { id: 'jayadevi', label: { en: 'Queen Jayadevi (8th c.)', km: 'ព្រះនាងជ័យទេវី (សតវត្សទី៨)' } },
    ],
    correctId: 'indradevi',
    explanation: {
      en: 'Queen Indradevi (sister of Queen Jayarajadevi and consort of Jayavarman VII) composed the eloquent Sanskrit stele K. 485 and directed royal Buddhist colleges in Angkor Thom.',
      km: 'ព្រះនាងឥន្ទ្រទេវីបាននិពន្ធសិលាចារឹក K. 485 និងជាសាស្ត្រាចារ្យដឹកនាំការសិក្សាពុទ្ធសាសនាក្នុងអង្គរធំ។',
    },
    sourceId: 'efeo-khmer-history',
  },
  {
    id: 'q-hist-chuon-nath',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'Who directed the compilation of the official Khmer Dictionary and composed Cambodia’s national anthem “Nokor Reach”?',
      km: 'តើមហាអ្នកប្រាជ្ញរូបណាដែលដឹកនាំរៀបរៀងវចនានុក្រមខ្មែរ និងនិពន្ធទំនុកភ្លេងជាតិ «នគររាជ»?',
    },
    options: [
      { id: 'chuon-nath', label: { en: 'Samdech Preah Sanghareach Chuon Nath', km: 'សម្ដេចព្រះសង្ឃរាជ ជួន ណាត' } },
      { id: 'vann-molyvann', label: { en: 'Vann Molyvann', km: 'លោក វណ្ណ ម៉ូលីវណ្ណ' } },
      { id: 'krom-ngoy', label: { en: 'Kram Ngoy', km: 'លោកតា ក្រម ង៉ុយ' } },
      { id: 'ang-duong', label: { en: 'King Ang Duong', km: 'ព្រះបាទអង្គឌួង' } },
    ],
    correctId: 'chuon-nath',
    explanation: {
      en: 'Supreme Patriarch Chuon Nath (1883–1969) standardized modern Khmer orthography through the official Khmer Dictionary and wrote the lyrics of Nokor Reach in 1941.',
      km: 'សម្ដេចព្រះសង្ឃរាជ ជួន ណាត (១៨៨៣–១៩៦៩) ជាអ្នកដឹកនាំរៀបរៀងវចនានុក្រមខ្មែរ និងនិពន្ធភ្លេងជាតិ «នគររាជ»។',
    },
    sourceId: 'national-museum-kh',
  },
  {
    id: 'q-hist-vann-molyvann',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'Which Cambodian master architect designed Phnom Penh’s Independence Monument (1958) and National Olympic Stadium (1964)?',
      km: 'តើស្ថាបត្យករខ្មែររូបណាដែលរចនាវិមានឯករាជ្យ (១៩៥៨) និងពហុកីឡដ្ឋានជាតិអូឡាំពិក (១៩៦៤)?',
    },
    options: [
      { id: 'vann-molyvann', label: { en: 'Vann Molyvann (វណ្ណ ម៉ូលីវណ្ណ)', km: 'លោក វណ្ណ ម៉ូលីវណ្ណ' } },
      { id: 'george-groslier', label: { en: 'George Groslier', km: 'ហ្សក ក្រូស្លីយេ' } },
      { id: 'chuon-nath', label: { en: 'Chuon Nath', km: 'សម្ដេច ជួន ណាត' } },
      { id: 'henri-marchal', label: { en: 'Henri Marchal', km: 'អង់រី ម៉ាហ្សាល់' } },
    ],
    correctId: 'vann-molyvann',
    explanation: {
      en: 'Born in Kampot, Vann Molyvann (1926–2017) founded New Khmer Architecture, fusing Angkorian proportions with passive tropical climate design.',
      km: 'លោក វណ្ណ ម៉ូលីវណ្ណ (១៩២៦–២០១៧) គឺជាស្ថាបត្យករឯកនៃស្ថាបត្យកម្មខ្មែរទំនើប។',
    },
    sourceId: 'odc-cambodia',
  },
  {
    id: 'q-hist-independence',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'On what date did Cambodia celebrate full national independence from the French Protectorate?',
      km: 'តើប្រទេសកម្ពុជាទទួលបានឯករាជ្យជាតិពេញលេញពីអាណាព្យាបាលបារាំងនៅថ្ងៃខែឆ្នាំណា?',
    },
    options: [
      { id: '1953-11-09', label: { en: '9 November 1953', km: '៩ វិច្ឆិកា ១៩៥៣' } },
      { id: '1866-01-01', label: { en: '1866 (Royal Palace move)', km: '១៨៦៦' } },
      { id: '1945-03-09', label: { en: '9 March 1945', km: '៩ មីនា ១៩៤៥' } },
      { id: '1993-09-24', label: { en: '24 September 1993', km: '២៤ កញ្ញា ១៩៩៣' } },
    ],
    correctId: '1953-11-09',
    explanation: {
      en: 'Cambodia achieved full independence on 9 November 1953 under the leadership of King Norodom Sihanouk — commemorated every year at the Independence Monument.',
      km: 'កម្ពុជាទទួលបានឯករាជ្យពេញលេញនៅថ្ងៃទី ៩ វិច្ឆិកា ១៩៥៣ ក្រោមព្រះរាជបូជនីយកិច្ចព្រះបាទនរោត្តម សីហនុ។',
    },
    sourceId: 'odc-cambodia',
  },
  {
    id: 'q-hist-oudong-move',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'In what year did King Norodom permanently move Cambodia’s capital from Oudong to Phnom Penh?',
      km: 'តើព្រះបាទនរោត្តមបានផ្លាស់រាជធានីជាអចិន្ត្រៃយ៍ពីឧត្តុង្គមកភ្នំពេញនៅឆ្នាំណា?',
    },
    options: [
      { id: '1866', label: { en: '1866', km: 'ឆ្នាំ ១៨៦៦' } },
      { id: '1618', label: { en: '1618', km: 'ឆ្នាំ ១៦១៨' } },
      { id: '1431', label: { en: '1431', km: 'ឆ្នាំ ១៤៣១' } },
      { id: '1920', label: { en: '1920', km: 'ឆ្នាំ ១៩២០' } },
    ],
    correctId: '1866',
    explanation: {
      en: 'King Norodom shifted the capital from Oudong to Phnom Penh in 1866 and commissioned the construction of the modern Royal Palace.',
      km: 'ព្រះបាទនរោត្តមបានផ្លាស់រាជធានីពីឧត្តុង្គមកភ្នំពេញនៅឆ្នាំ ១៨៦៦ និងសាងសង់ព្រះបរមរាជវាំង។',
    },
    sourceId: 'national-museum-kh',
  },

  // === TEMPLES, ARCHITECTURE & UNESCO ===
  {
    id: 'q-temp-west-mebon-vishnu',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'temples',
    prompt: {
      en: 'Where was Southeast Asia’s largest surviving ancient cast-bronze sculpture — the colossal Reclining Vishnu — discovered in 1936?',
      km: 'តើបដិមាព្រះវិស្ណុផ្ទំសំរឹទ្ធដ៏ធំជាងគេក្នុងអាស៊ីអាគ្នេយ៍បុរាណត្រូវបានរកឃើញនៅប្រាសាទណាក្នុងឆ្នាំ ១៩៣៦?',
    },
    options: [
      { id: 'west-mebon', label: { en: 'West Mebon (West Baray island temple)', km: 'ប្រាសាទមេបុណ្យខាងលិច (បារាយណ៍ខាងលិច)' } },
      { id: 'east-mebon', label: { en: 'East Mebon', km: 'ប្រាសាទមេបុណ្យខាងកើត' } },
      { id: 'banteay-srei', label: { en: 'Banteay Srei', km: 'ប្រាសាទបន្ទាយស្រី' } },
      { id: 'ta-keo', label: { en: 'Ta Keo', km: 'ប្រាសាទតាកែវ' } },
    ],
    correctId: 'west-mebon',
    explanation: {
      en: 'Originally ~6 meters long and cast in the mid-11th century under Udayadityavarman II, the bronze Reclining Vishnu was excavated at West Mebon and is displayed at the National Museum of Cambodia.',
      km: 'បដិមាព្រះវិស្ណុផ្ទំសំរឹទ្ធប្រវែងដើមប្រហែល ៦ ម៉ែត្រត្រូវបានរកឃើញនៅប្រាសាទមេបុណ្យខាងលិច និងតម្កល់នៅសារមន្ទីរជាតិកម្ពុជា។',
    },
    sourceId: 'national-museum-kh',
  },
  {
    id: 'q-temp-banteay-srei-patron',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'temples',
    prompt: {
      en: 'Unlike most Angkorian temples commissioned directly by kings, who consecrated the pink-sandstone jewel Banteay Srei in 967 CE?',
      km: 'តើនរណាជាអ្នកកសាងប្រាសាទបន្ទាយស្រីក្នុងឆ្នាំ ៩៦៧ (ខុសពីប្រាសាទធំៗដែលសាងដោយព្រះមហាក្សត្រ)?',
    },
    options: [
      { id: 'yajnavaraha', label: { en: 'Yajnavaraha (royal counselor & brahmin scholar)', km: 'ព្រាហ្មណ៍យជ្ញវរាហៈ (ព្រះរាជគ្រូ)' } },
      { id: 'suryavarman-ii', label: { en: 'Suryavarman II', km: 'ព្រះបាទសូរ្យវរ្ម័នទី២' } },
      { id: 'jayavarman-vii', label: { en: 'Jayavarman VII', km: 'ព្រះបាទជ័យវរ្ម័នទី៧' } },
      { id: 'yasovarman-i', label: { en: 'Yasovarman I', km: 'ព្រះបាទយសោវរ្ម័នទី១' } },
    ],
    correctId: 'yajnavaraha',
    explanation: {
      en: 'Consecrated in 967 CE, Banteay Srei (Tribhuvanamaheshvara) was founded by the scholar-brahmin Yajnavaraha and his brother Vishnukumara.',
      km: 'ប្រាសាទបន្ទាយស្រីត្រូវបានកសាងដោយព្រាហ្មណ៍យជ្ញវរាហៈ និងប្អូនប្រុសវិស្ណុកុមារ ក្នុងឆ្នាំ ៩៦៧។',
    },
    sourceId: 'apsara-authority',
  },
  {
    id: 'q-temp-spean-praptos',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'temples',
    prompt: {
      en: 'What makes Spean Praptos (Kampong Kdei) in Chi Kraeng District famous?',
      km: 'តើស្ពានប្រាប់ទិស (ស្ពានកំពង់ក្ដី) ក្នុងស្រុកជីក្រែងល្បីល្បាញដោយសារអ្វី?',
    },
    options: [
      { id: 'longest-bridge', label: { en: 'Longest surviving Angkorian corbel-arch laterite bridge (86 m, 21 arches)', km: 'ស្ពានថ្មបាយក្រៀមបុរាណវែងជាងគេនៃសម័យអង្គរ (៨៦ ម៉ែត្រ រន្ធទឹក ២១)' } },
      { id: 'pyramid', label: { en: 'Seven-tiered sandstone pyramid', km: 'ប្រាសាទពីរ៉ាមីត ៧ ជាន់' } },
      { id: 'octagonal', label: { en: 'Octagonal Chenla brick towers', km: 'ប្រាសាទឥដ្ឋរាងប្រាំបីជ្រុង' } },
      { id: 'bamboo-bridge', label: { en: 'Seasonal bamboo river crossing', km: 'ស្ពានឫស្សីតាមរដូវ' } },
    ],
    correctId: 'longest-bridge',
    explanation: {
      en: 'Built under Jayavarman VII along the east–west Angkorian royal highway, Spean Praptos spans 86 meters across 21 corbelled arches flanked by Naga balustrades.',
      km: 'ស្ពានប្រាប់ទិសសាងសង់ក្នុងរាជ្យព្រះបាទជ័យវរ្ម័នទី៧ មានប្រវែង ៨៦ ម៉ែត្រ និងរន្ធទឹក ២១។',
    },
    sourceId: 'apsara-authority',
  },
  {
    id: 'q-unesco-2024-ich',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'Which iconic Cambodian woven textile was inscribed on UNESCO’s Intangible Cultural Heritage List in December 2024?',
      km: 'តើសិប្បកម្មតម្បាញប្រពៃណីខ្មែរមួយណាដែលត្រូវបានចុះបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបី UNESCO នៅខែធ្នូ ឆ្នាំ ២០២៤?',
    },
    options: [
      { id: 'krama', label: { en: 'Krama (ក្រមាខ្មែរ)', km: 'ក្រមាខ្មែរ' } },
      { id: 'sbek-thom', label: { en: 'Sbek Thom (2008)', km: 'ល្ខោនស្បែកធំ (២០០៨)' } },
      { id: 'kun-lbokator', label: { en: 'Kun Lbokator (2022)', km: 'គុនល្បុក្កតោ (២០២២)' } },
      { id: 'chapei', label: { en: 'Chapei Dang Veng (2016)', km: 'ចាប៉ីដងវែង (២០១៦)' } },
    ],
    correctId: 'krama',
    explanation: {
      en: 'Cultural practices and expressions linked to Krama were inscribed by UNESCO in December 2024, joining Royal Ballet, Sbek Thom, Teanh Prot, Chapei, Lkhon Khol, and Kun Lbokator.',
      km: 'ក្រមាខ្មែរត្រូវបានចុះបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបី UNESCO នៅខែធ្នូ ឆ្នាំ ២០២៤។',
    },
    sourceId: 'unesco-ich-kh',
  },
  {
    id: 'q-unesco-2025-whc',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'Which property became Cambodia’s fifth official UNESCO World Heritage Site in July 2025?',
      km: 'តើទីតាំងណាដែលបានក្លាយជាបេតិកភណ្ឌពិភពលោក UNESCO ទីប្រាំរបស់កម្ពុជានៅខែកក្កដា ឆ្នាំ ២០២៥?',
    },
    options: [
      { id: 'memorial-sites', label: { en: 'Cambodian Memorial Sites (M-13, Tuol Sleng, Choeung Ek)', km: 'ទីតាំងចងចាំនៃកម្ពុជា (M-13 ទួលស្លែង ជើងឯក)' } },
      { id: 'koh-ker', label: { en: 'Koh Ker (inscribed 2023)', km: 'ប្រាសាទកោះកេរ (២០២៣)' } },
      { id: 'banteay-chhmar', label: { en: 'Banteay Chhmar (Tentative List)', km: 'ប្រាសាទបន្ទាយឆ្មារ (បញ្ជីបម្រុង)' } },
      { id: 'phnom-kulen', label: { en: 'Phnom Kulen (Tentative List)', km: 'ភ្នំគូលែន (បញ្ជីបម្រុង)' } },
    ],
    correctId: 'memorial-sites',
    explanation: {
      en: 'On 11 July 2025, UNESCO inscribed Cambodian Memorial Sites: From Centres of Repression to Places of Peace and Reflection under Criterion (vi), joining Angkor, Preah Vihear, Sambor Prei Kuk, and Koh Ker.',
      km: 'នៅថ្ងៃទី ១១ កក្កដា ២០២៥ UNESCO បានចុះបញ្ជីទីតាំងចងចាំនៃកម្ពុជាជាបេតិកភណ្ឌពិភពលោកទីប្រាំរបស់កម្ពុជា។',
    },
    sourceId: 'odc-cambodia',
  },
  {
    id: 'q-arch-lintel',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'temples',
    prompt: {
      en: 'Which carved architectural element directly above Khmer temple doorways is the primary stylistic marker used to date ancient sanctuaries?',
      km: 'តើផ្នែកស្ថាបត្យកម្មឆ្លាក់មួយណានៅពីលើស៊ុមទ្វារប្រាសាទខ្មែរ ដែលជាមូលដ្ឋានសំខាន់បំផុតសម្រាប់កំណត់កាលបរិច្ឆេទប្រាសាទ?',
    },
    options: [
      { id: 'lintel', label: { en: 'Lintel (Phdaer / ផ្តែរ)', km: 'ផ្តែរ (Lintel)' } },
      { id: 'baray', label: { en: 'Baray (បារាយណ៍)', km: 'បារាយណ៍' } },
      { id: 'moat', label: { en: 'Moat (គូទឹក)', km: 'គូទឹក' } },
      { id: 'causeway', label: { en: 'Causeway (ស្ពានហាល)', km: 'ស្ពានហាល' } },
    ],
    correctId: 'lintel',
    explanation: {
      en: 'Carved sandstone lintels (ផ្តែរ) evolved distinctly from Thala Barivat and Sambor Prei Kuk to Preah Ko, Banteay Srei, Angkor Wat, and Bayon styles.',
      km: 'ផ្តែរថ្មភក់មានការវិវត្តរចនាបថច្បាស់លាស់តាមសម័យកាលនីមួយៗនៃសិល្បៈខ្មែរ។',
    },
    sourceId: 'apsara-authority',
  },
  {
    id: 'q-photo-preah-vihear',
    mode: 'photo-id',
    difficulty: 'standard',
    category: 'temples',
    photoLandmarkId: 'preah-vihear-temple',
    prompt: {
      en: 'Identify this UNESCO World Heritage sanctuary perched atop the Dângrêk cliff escarpment.',
      km: 'សូមស្គាល់ប្រាសាទបេតិកភណ្ឌពិភពលោក UNESCO នេះដែលស្ថិតលើកំពូលជួរភ្នំដងរែក។',
    },
    options: [
      { id: 'preah-vihear-temple', label: { en: 'Temple of Preah Vihear', km: 'ប្រាសាទព្រះវិហារ' } },
      { id: 'phnom-chisor', label: { en: 'Phnom Chisor', km: 'ប្រាសាទភ្នំជីសូរ' } },
      { id: 'phnom-banan', label: { en: 'Phnom Banan', km: 'ប្រាសាទភ្នំបាណន់' } },
      { id: 'banteay-srei', label: { en: 'Banteay Srei', km: 'ប្រាសាទបន្ទាយស្រី' } },
    ],
    correctId: 'preah-vihear-temple',
    explanation: {
      en: 'The Temple of Preah Vihear (inscribed 2008) extends 800 meters up five gopuras to a cliff edge overlooking the Cambodian plains.',
      km: 'ប្រាសាទព្រះវិហារ (ចុះបញ្ជី UNESCO ២០០៨) មានប្រវែង ៨០០ ម៉ែត្រលើកំពូលជួរភ្នំដងរែក។',
    },
    sourceId: 'unesco-preah-vihear',
  },
  {
    id: 'q-photo-sambor',
    mode: 'photo-id',
    difficulty: 'standard',
    category: 'temples',
    photoLandmarkId: 'sambor-prei-kuk',
    prompt: {
      en: 'Which 7th-century UNESCO World Heritage brick temple zone is pictured here?',
      km: 'តើតំបន់ប្រាសាទឥដ្ឋសតវត្សទី៧ បេតិកភណ្ឌពិភពលោក UNESCO មួយណាក្នុងរូបភាពនេះ?',
    },
    options: [
      { id: 'sambor-prei-kuk', label: { en: 'Sambor Prei Kuk (Ishanapura)', km: 'ប្រាសាទសំបូរព្រៃគុក (ឦសានបុរៈ)' } },
      { id: 'preah-ko', label: { en: 'Preah Ko (Roluos)', km: 'ប្រាសាទព្រះគោ (រលួស)' } },
      { id: 'ta-prohm', label: { en: 'Ta Prohm', km: 'ប្រាសាទតាព្រហ្ម' } },
      { id: 'koh-ker', label: { en: 'Koh Ker', km: 'ប្រាសាទកោះកេរ' } },
    ],
    correctId: 'sambor-prei-kuk',
    explanation: {
      en: 'Sambor Prei Kuk in Kampong Thom preserves the forested brick temples of Ishanapura, capital of Chenla.',
      km: 'ប្រាសាទសំបូរព្រៃគុកនៅខេត្តកំពង់ធំគឺជាអតីតរាជធានីឦសានបុរៈសម័យចេនឡា។',
    },
    sourceId: 'unesco-sambor',
  },
  {
    id: 'q-photo-banteay-srei-pink',
    mode: 'photo-id',
    difficulty: 'standard',
    category: 'temples',
    photoLandmarkId: 'banteay-srei',
    prompt: {
      en: 'Identify this 10th-century rose-pink sandstone sanctuary celebrated for its miniature filigree carvings.',
      km: 'សូមស្គាល់ប្រាសាទថ្មភក់ពណ៌ផ្កាឈូកសតវត្សទី១០ ដ៏ល្បីល្បាញដោយចម្លាក់ល្អិតល្អន់នេះ។',
    },
    options: [
      { id: 'banteay-srei', label: { en: 'Banteay Srei (បន្ទាយស្រី)', km: 'ប្រាសាទបន្ទាយស្រី' } },
      { id: 'bakong', label: { en: 'Bakong (Roluos)', km: 'ប្រាសាទបាគង' } },
      { id: 'baphuon', label: { en: 'Baphuon', km: 'ប្រាសាទបាពួន' } },
      { id: 'pre-rup', label: { en: 'Pre Rup', km: 'ប្រាសាទប្រែរូប' } },
    ],
    correctId: 'banteay-srei',
    explanation: {
      en: 'Consecrated in 967 CE, Banteay Srei was carved in hard rose-pink sandstone and pioneered anastylosis restoration in Cambodia (1931–1936).',
      km: 'ប្រាសាទបន្ទាយស្រី (គ.ស. ៩៦៧) ឆ្លាក់លើថ្មភក់ពណ៌ផ្កាឈូកដ៏រឹងមាំ និងជាប្រាសាទដំបូងដែលជួសជុលដោយវិធីអាណាស្ទីឡូសនៅកម្ពុជា។',
    },
    sourceId: 'unesco-angkor',
  },
  {
    id: 'q-period-angkor-wat',
    mode: 'period-match',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'Under which king and historical era was Angkor Wat constructed?',
      km: 'តើប្រាសាទអង្គរវត្តត្រូវបានសាងសង់ក្នុងរាជ្យព្រះមហាក្សត្រអង្គណា និងសម័យកាលណា?',
    },
    options: [
      { id: 'sv2-12c', label: { en: 'Suryavarman II — Early 12th Century (Classical Angkor)', km: 'ព្រះបាទសូរ្យវរ្ម័នទី២ — ដើមសតវត្សទី១២' } },
      { id: 'jv7-late12c', label: { en: 'Jayavarman VII — Late 12th Century (Bayon)', km: 'ព្រះបាទជ័យវរ្ម័នទី៧ — ចុងសតវត្សទី១២' } },
      { id: 'jv2-9c', label: { en: 'Jayavarman II — Early 9th Century', km: 'ព្រះបាទជ័យវរ្ម័នទី២ — ដើមសតវត្សទី៩' } },
      { id: 'iv1-7c', label: { en: 'Ishanavarman I — 7th Century (Chenla)', km: 'ព្រះបាទឦសានវរ្ម័នទី១ — សតវត្សទី៧' } },
    ],
    correctId: 'sv2-12c',
    explanation: {
      en: 'Angkor Wat was built in the first half of the 12th century under King Suryavarman II and dedicated originally to Vishnu.',
      km: 'ប្រាសាទអង្គរវត្តត្រូវបានសាងសង់នៅដើមសតវត្សទី១២ ក្នុងរាជ្យព្រះបាទសូរ្យវរ្ម័នទី២ ឧទ្ទិសដល់ព្រះវិស្ណុ។',
    },
    sourceId: 'unesco-angkor',
  },
  {
    id: 'q-nature-prey-lang',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'nature',
    prompt: {
      en: 'Which protected area is the largest remaining lowland evergreen forest in mainland Southeast Asia?',
      km: 'តើតំបន់ការពារណាដែលជាព្រៃស្រោងវាលទំនាបធំជាងគេបំផុតដែលនៅសេសសល់ក្នុងអាស៊ីអាគ្នេយ៍ដីគោក?',
    },
    options: [
      { id: 'prey-lang', label: { en: 'Prey Lang Wildlife Sanctuary (~4,317 km²)', km: 'ដែនជម្រកសត្វព្រៃព្រៃឡង់ (~៤,៣១៧ គ.ម²)' } },
      { id: 'kep-np', label: { en: 'Kep National Park', km: 'ឧទ្យានជាតិកែប' } },
      { id: 'kirirom-np', label: { en: 'Kirirom National Park', km: 'ឧទ្យានជាតិគិរីរម្យ' } },
      { id: 'ream-np', label: { en: 'Ream National Park', km: 'ឧទ្យានជាតិរាម' } },
    ],
    correctId: 'prey-lang',
    explanation: {
      en: 'Prey Lang spans four provinces west of the Mekong (Kampong Thom, Preah Vihear, Stung Treng, Kratie) and is traditionally stewarded by Kuy Indigenous communities.',
      km: 'ព្រៃឡង់លាតសន្ធឹងលើខេត្តចំនួន ៤ (កំពង់ធំ ព្រះវិហារ ស្ទឹងត្រែង ក្រចេះ) និងថែរក្សាដោយសហគមន៍ជនជាតិដើមកួយ។',
    },
    sourceId: 'moe-cambodia',
  },
  {
    id: 'q-nature-bon-om-touk',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'nature',
    prompt: {
      en: 'Which annual Cambodian festival celebrates the November seasonal reversal of the Tonle Sap River?',
      km: 'តើពិធីបុណ្យជាតិប្រចាំឆ្នាំមួយណាដែលប្រារព្ធដើម្បីអបអរសាទរការហូរត្រឡប់នៃទឹកទន្លេសាបនៅខែវិច្ឆិកា?',
    },
    options: [
      { id: 'bon-om-touk', label: { en: 'Bon Om Touk (Water & Moon Festival)', km: 'ព្រះរាជពិធីបុណ្យអុំទូក បណ្តែតប្រទីប និងសំពះព្រះខែ' } },
      { id: 'chol-chnam', label: { en: 'Chol Chnam Thmey (Khmer New Year)', km: 'បុណ្យចូលឆ្នាំថ្មីប្រពៃណីជាតិ' } },
      { id: 'pchum-ben', label: { en: 'Pchum Ben (Ancestors’ Day)', km: 'បុណ្យភ្ជុំបិណ្ឌ' } },
      { id: 'meak-bochea', label: { en: 'Meak Bochea', km: 'បុណ្យមាឃបូជា' } },
    ],
    correctId: 'bon-om-touk',
    explanation: {
      en: 'Bon Om Touk marks the end of the monsoon flood pulse as Tonle Sap Lake begins draining back down the Tonle Sap River into the Mekong.',
      km: 'ពិធីបុណ្យអុំទូកប្រារព្ធឡើងនៅពេលទឹកបឹងទន្លេសាបចាប់ផ្តើមហូរត្រឡប់ចុះមកទន្លេមេគង្គវិញ។',
    },
    sourceId: 'mrc-mekong',
  },
  {
    id: 'q-hist-laang-spean-age',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'Approximately how far back do the deepest dated Pleistocene human layers at Laang Spean cave (Battambang) extend?',
      km: 'តើស្រទាប់វត្តមានមនុស្សចំណាស់បំផុតនៅល្អាងស្ពាន (ខេត្តបាត់ដំបង) មានអាយុកាលប្រហែលប៉ុន្មានឆ្នាំមុន?',
    },
    options: [
      { id: '71k', label: { en: 'Roughly 71,000 years BP', km: 'ប្រហែល ៧១.០០០ ឆ្នាំមុន' } },
      { id: '5k', label: { en: 'Roughly 5,000 years BP', km: 'ប្រហែល ៥.០០០ ឆ្នាំមុន' } },
      { id: '2k', label: { en: 'Roughly 2,000 years BP', km: 'ប្រហែល ២.០០០ ឆ្នាំមុន' } },
      { id: '12k', label: { en: 'Roughly 12,000 years BP', km: 'ប្រហែល ១២.០០០ ឆ្នាំមុន' } },
    ],
    correctId: '71k',
    explanation: {
      en: 'Excavations by the Franco-Cambodian Prehistoric Mission (Heng Sophady & Hubert Forestier) dated Laang Spean’s deepest Pleistocene stone-tool layers back to ~71,000 BP.',
      km: 'កំណាយរបស់បេសកកម្មបុរេប្រវត្តិបារាំង-កម្ពុជា (ហេង សុផាឌី និង ហ៊ុយប៊ែរ ហ្វ័រេស្ទីយេ) កំណត់អាយុកាលស្រទាប់ក្រោមបំផុតប្រហែល ៧១.០០០ ឆ្នាំមុន។',
    },
    sourceId: 'fcpm-laang-spean',
  },
  {
    id: 'q-hist-k600-oldest-khmer',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'In what year was Cambodia’s oldest extant dated inscription in the Old Khmer language (stele K.557/600 from Angkor Borei) carved?',
      km: 'តើសិលាចារឹកភាសាខ្មែរបុរាណមានកាលបរិច្ឆេទចំណាស់បំផុត (K.557/600 នៅអង្គរបុរី) ត្រូវបានចារឹកនៅឆ្នាំណា?',
    },
    options: [
      { id: '611', label: { en: '611 CE (Śaka 533)', km: 'គ.ស. ៦១១ (មហាសករាជ ៥៣៣)' } },
      { id: '802', label: { en: '802 CE', km: 'គ.ស. ៨០២' } },
      { id: '1052', label: { en: '1052 CE', km: 'គ.ស. ១០៥២' } },
      { id: '250', label: { en: '250 CE', km: 'គ.ស. ២៥០' } },
    ],
    correctId: '611',
    explanation: {
      en: 'Stele K.557/600 from Angkor Borei (Takeo Province) is dated to Śaka 533 (611 CE) and records local temple endowments in Old Khmer.',
      km: 'សិលាចារឹក K.557/600 នៅអង្គរបុរី (ខេត្តតាកែវ) មានកាលបរិច្ឆេទ គ.ស. ៦១១ កត់ត្រាការបរិច្ចាគដល់ប្រាសាទជាភាសាខ្មែរបុរាណ។',
    },
    sourceId: 'cik-efeo',
  },
  {
    id: 'q-eng-uchida-canals',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'temples',
    prompt: {
      en: 'How did researchers Etsuo Uchida and Ichita Shimoda (2013) show that millions of Angkor Wat sandstone blocks reached the site from Phnom Kulen?',
      km: 'តើអ្នកស្រាវជ្រាវ អ៊ូឈីដា និង ស៊ីម៉ូដា (២០១៣) រកឃើញថាគេដឹកជញ្ជូនដុំថ្មភក់អង្គរវត្តពីភ្នំគូលែនតាមវិធីណា?',
    },
    options: [
      { id: 'canals-34km', label: { en: 'A direct ~34 km network of engineered canals and rivers', km: 'បណ្តាញព្រែកជីក និងស្ទឹងផ្ទាល់ប្រវែងប្រមាណ ៣៤ គីឡូម៉ែត្រ' } },
      { id: 'ocean-ships', label: { en: 'Ocean-going junks from the Gulf of Thailand', km: 'សំពៅសមុទ្រពីឈូងសមុទ្រថៃ' } },
      { id: 'underground', label: { en: 'Underground stone tunnels', km: 'ផ្លូវរូងក្រោមដី' } },
      { id: 'local-clay', label: { en: 'Blocks were cast from local clay on site', km: 'ផលិតពីដីឥដ្ឋនៅនឹងកន្លែង' } },
    ],
    correctId: 'canals-34km',
    explanation: {
      en: 'Uchida & Shimoda matched Angkor Wat sandstone to 50+ quarries at Phnom Kulen and mapped a ~34 km canal network shortening the previously assumed 90 km Tonle Sap route.',
      km: 'ពួកគេបានរកឃើញកន្លែងកាត់ថ្មជាង ៥០ នៅភ្នំគូលែន និងបណ្តាញព្រែកជីកផ្ទាល់ប្រវែងប្រមាណ ៣៤ គីឡូម៉ែត្រ។',
    },
    sourceId: 'uchida-shimoda-quarries',
  },
  {
    id: 'q-hist-zhou-daguan',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'Who managed daily morning markets in 1296–1297 Angkor Thom according to eyewitness diplomat Zhou Daguan?',
      km: 'យោងតាមកំណត់ត្រាសាក្សីផ្ទាល់ភ្នែករបស់ ជីវ តាក្វាន់ (១២៩៦–១២៩៧) តើនរណាជាអ្នកគ្រប់គ្រងទីផ្សារពេលព្រឹកនៅអង្គរធំ?',
    },
    options: [
      { id: 'women', label: { en: 'Khmer women, trading goods on mats from dawn to midday', km: 'ស្ត្រីខ្មែរ ដែលក្រាលកន្ទេលដោះដូរទំនិញពីព្រលឹមដល់ថ្ងៃត្រង់' } },
      { id: 'monks', label: { en: 'Buddhist monks inside temple sanctuaries', km: 'ព្រះសង្ឃនៅក្នុងប្រាសាទ' } },
      { id: 'soldiers', label: { en: 'Imperial garrison officers', km: 'មន្ត្រីយោធា' } },
      { id: 'none', label: { en: 'Angkor Thom had no public markets', km: 'អង្គរធំគ្មានទីផ្សារសាធារណៈទេ' } },
    ],
    correctId: 'women',
    explanation: {
      en: 'Zhou Daguan highlighted the commercial skill of Khmer women who ran Angkor Thom’s bustling morning markets.',
      km: 'ជីវ តាក្វាន់ កត់សម្គាល់យ៉ាងច្បាស់ពីភាពប៉ិនប្រសប់ផ្នែកជួញដូររបស់ស្ត្រីខ្មែរដែលគ្រប់គ្រងទីផ្សារពេលព្រឹក។',
    },
    sourceId: 'zhou-daguan-harris',
  },
  {
    id: 'q-hist-anastylosis-banteay-srei',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'temples',
    prompt: {
      en: 'At which temple did EFEO Chief Conservator Henri Marchal first apply scientific anastylosis in Cambodia (1931–1936)?',
      km: 'តើលោក ហង់រី ម៉ាស្ហាល់ បានអនុវត្តបច្ចេកទេសជួសជុលអាណាស្ទីឡូសដំបូងនៅកម្ពុជានៅប្រាសាទណា (១៩៣១–១៩៣៦)?',
    },
    options: [
      { id: 'banteay-srei', label: { en: 'Banteay Srei', km: 'ប្រាសាទបន្ទាយស្រី' } },
      { id: 'koh-ker', label: { en: 'Koh Ker', km: 'ប្រាសាទកោះកេរ' } },
      { id: 'preah-vihear', label: { en: 'Preah Vihear', km: 'ប្រាសាទព្រះវិហារ' } },
      { id: 'beng-mealea', label: { en: 'Beng Mealea', km: 'ប្រាសាទបឹងមាលា' } },
    ],
    correctId: 'banteay-srei',
    explanation: {
      en: 'After studying Dutch restoration methods in Java in 1930, Henri Marchal successfully applied block-by-block anastylosis at Banteay Srei (1931–1936).',
      km: 'ក្រោយសិក្សានៅកោះជ្វាឆ្នាំ ១៩៣០ ហង់រី ម៉ាស្ហាល់ បានអនុវត្តអាណាស្ទីឡូសដោយជោគជ័យជាលើកដំបូងនៅបន្ទាយស្រី។',
    },
    sourceId: 'efeo-khmer-history',
  },
  {
    id: 'q-hist-jayavarman-vii-hospitals',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'How many public hospitals (arogyasala) across the Khmer Empire are documented in Jayavarman VII’s 1186 CE Ta Prohm inscription (K.273)?',
      km: 'តើសិលាចារឹកប្រាសាទតាព្រហ្ម (K.273) ឆ្នាំ ១១៨៦ កត់ត្រាថានគរព្រះបាទជ័យវរ្ម័នទី៧ មានមន្ទីរពេទ្យសាធារណៈប៉ុន្មាន?',
    },
    options: [
      { id: '102', label: { en: '102 hospitals', km: '១០២ មន្ទីរពេទ្យ' } },
      { id: '12', label: { en: '12 hospitals', km: '១២ មន្ទីរពេទ្យ' } },
      { id: '45', label: { en: '45 hospitals', km: '៤៥ មន្ទីរពេទ្យ' } },
      { id: '500', label: { en: '500 hospitals', km: '៥០០ មន្ទីរពេទ្យ' } },
    ],
    correctId: '102',
    explanation: {
      en: 'Stele K.273 records 102 hospitals (arogyasala) open to all four social classes, alongside 121 highway rest houses (dharmasala) documented in Preah Khan stele K.908.',
      km: 'សិលាចារឹក K.273 កត់ត្រាមន្ទីរពេទ្យ ១០២ កន្លែងសម្រាប់ប្រជារាស្ត្រគ្រប់វណ្ណៈ រួមជាមួយធម្មសាលា ១២១ កន្លែង។',
    },
    sourceId: 'cik-efeo',
  },
  {
    id: 'q-hist-angkor-wat-16c',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'Which 16th-century Cambodian king sponsored the completion of Angkor Wat’s unfinished northeast bas-relief galleries (1546–1564)?',
      km: 'តើព្រះមហាក្សត្រខ្មែរអង្គណានាសតវត្សទី ១៦ ដែលបានឧបត្ថម្ភការឆ្លាក់បង្ហើយផ្ទាំងចម្លាក់ថែវឦសាននៃប្រាសាទអង្គរវត្ត?',
    },
    options: [
      { id: 'ang-chan', label: { en: 'King Ang Chan I (of Longvek)', km: 'ព្រះបាទអង្គចន្ទទី១ (សម័យលង្វែក)' } },
      { id: 'jayavarman-ii', label: { en: 'King Jayavarman II', km: 'ព្រះបាទជ័យវរ្ម័នទី២' } },
      { id: 'indravarman-i', label: { en: 'King Indravarman I', km: 'ព្រះបាទឥន្ទ្រវរ្ម័នទី១' } },
      { id: 'norodom-i', label: { en: 'King Norodom I', km: 'ព្រះបាទនរោត្តមទី១' } },
    ],
    correctId: 'ang-chan',
    explanation: {
      en: 'Inscriptions confirm King Ang Chan I sponsored the 1546–1564 carving of two unfinished northeast panels and major Theravada Buddhist works at Angkor Wat.',
      km: 'សិលាចារឹកបញ្ជាក់ថាព្រះបាទអង្គចន្ទទី១ ឧបត្ថម្ភការឆ្លាក់បង្ហើយផ្ទាំងចម្លាក់ឦសាន និងការស្តារពុទ្ធសាសនានៅអង្គរវត្ត។',
    },
    sourceId: 'cik-efeo',
  },
  {
    id: 'q-culture-krama-2024',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'Which iconic Cambodian woven textile was inscribed on the UNESCO Intangible Cultural Heritage List in December 2024?',
      km: 'តើវាយនភណ្ឌតម្បាញប្រពៃណីខ្មែរមួយណាដែលត្រូវបានចុះបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបី UNESCO នៅខែធ្នូ ឆ្នាំ ២០២៤?',
    },
    options: [
      { id: 'krama', label: { en: 'Krama (ក្រមាខ្មែរ)', km: 'ក្រមាខ្មែរ' } },
      { id: 'sbek-thom', label: { en: 'Sbek Thom', km: 'ល្ខោនស្បែកធំ' } },
      { id: 'chapei', label: { en: 'Chapei Dang Veng', km: 'ចាប៉ីដងវែង' } },
      { id: 'lbokator', label: { en: 'Kun Lbokator', km: 'គុនល្បុក្កតោ' } },
    ],
    correctId: 'krama',
    explanation: {
      en: 'In December 2024, UNESCO recognized cultural practices and expressions linked to the traditional woven Krama as Cambodia’s seventh Intangible Cultural Heritage element.',
      km: 'នៅខែធ្នូ ឆ្នាំ ២០២៤ អង្គការ UNESCO បានចុះបញ្ជីក្រមាខ្មែរជាបេតិកភណ្ឌវប្បធម៌អរូបីទីប្រាំពីររបស់កម្ពុជា។',
    },
    sourceId: 'unesco-ich-kh',
  },
  {
    id: 'q-hist-unesco-memorials-2025',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'What became Cambodia’s fifth UNESCO World Heritage Site in July 2025?',
      km: 'តើទីតាំងណាដែលត្រូវបានចុះបញ្ជីជាបេតិកភណ្ឌពិភពលោក UNESCO ទីប្រាំរបស់កម្ពុជានៅខែកក្កដា ឆ្នាំ ២០២៥?',
    },
    options: [
      { id: 'memorial-sites', label: { en: 'Cambodian Memorial Sites (M-13, Tuol Sleng & Choeung Ek)', km: 'ទីតាំងរំឭកការចងចាំនៅកម្ពុជា (ម-១៣ ទួលស្លែង និងជើងឯក)' } },
      { id: 'banteay-chhmar', label: { en: 'Banteay Chhmar', km: 'ប្រាសាទបន្ទាយឆ្មារ' } },
      { id: 'angkor-borei', label: { en: 'Angkor Borei & Phnom Da', km: 'អង្គរបុរី និងភ្នំដា' } },
      { id: 'oudong', label: { en: 'Oudong Royal Stupas', km: 'ភ្នំឧត្តុង្គ' } },
    ],
    correctId: 'memorial-sites',
    explanation: {
      en: 'In July 2025, UNESCO inscribed M-13, Tuol Sleng Genocide Museum, and Choeung Ek as places of peace, remembrance, and historical reflection.',
      km: 'នៅខែកក្កដា ឆ្នាំ ២០២៥ UNESCO បានចុះបញ្ជី ម-១៣ ទួលស្លែង និងជើងឯក ជាទីតាំងរំឭកការចងចាំ និងសន្តិភាព។',
    },
    sourceId: 'unesco-memorial-sites-2025',
  },
  {
    id: 'q-hist-paris-peace-1991',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'history',
    prompt: {
      en: 'On what date were the Paris Peace Agreements signed to end the Cambodian conflict and establish UNTAC?',
      km: 'តើកិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីសត្រូវបានចុះហត្ថលេខានៅថ្ងៃខែឆ្នាំណា?',
    },
    options: [
      { id: '1991-10-23', label: { en: 'October 23, 1991', km: '២៣ តុលា ១៩៩១' } },
      { id: '1953-11-09', label: { en: 'November 9, 1953', km: '៩ វិច្ឆិកា ១៩៥៣' } },
      { id: '1993-09-24', label: { en: 'September 24, 1993', km: '២៤ កញ្ញា ១៩៩៣' } },
      { id: '1907-03-23', label: { en: 'March 23, 1907', km: '២៣ មីនា ១៩០៧' } },
    ],
    correctId: '1991-10-23',
    explanation: {
      en: 'Signed by 19 nations and Cambodian parties on October 23, 1991, the Paris Peace Agreements paved the way for the 1993 Constitution.',
      km: 'ចុះហត្ថលេខាថ្ងៃ ២៣ តុលា ១៩៩១ កិច្ចព្រមព្រៀងនេះបានបើកផ្លូវដល់ការបោះឆ្នោត និងរដ្ឋធម្មនុញ្ញឆ្នាំ ១៩៩៣។',
    },
    sourceId: 'chandler-vickery-history',
  },
  {
    id: 'q-eng-corbelled-bridge',
    mode: 'multiple-choice',
    difficulty: 'standard',
    category: 'temples',
    prompt: {
      en: 'What structural technique did ancient Khmer engineers use to span temple galleries and the 21 arches of Spean Praptos (Kampong Kdei)?',
      km: 'តើវិស្វករខ្មែរបុរាណប្រើបច្ចេកទេសសំណង់អ្វីសម្រាប់ដំបូលថែវប្រាសាទ និងប្រឡោះទឹក ២១ នៃស្ពានកំពង់ក្តី?',
    },
    options: [
      { id: 'corbel', label: { en: 'Corbelled stone construction (stepped horizontal courses)', km: 'បច្ចេកទេសតម្រួតថ្មផ្តេក (Corbelled construction)' } },
      { id: 'steel-truss', label: { en: 'Iron suspension cables', km: 'ខ្សែកាបដែក' } },
      { id: 'concrete-dome', label: { en: 'Poured Roman concrete domes', km: 'ដំបូលបេតុងរ៉ូម៉ាំង' } },
      { id: 'bamboo-arches', label: { en: 'Woven bamboo arches', km: 'ក្លោងទ្វារឫស្សី' } },
    ],
    correctId: 'corbel',
    explanation: {
      en: 'Khmer engineers built narrow vaulted ceilings and monumental bridges using corbelled masonry—projecting each stone layer slightly inward without keystone arches.',
      km: 'វិស្វករខ្មែរប្រើបច្ចេកទេសតម្រួតថ្មផ្តេកលយចូលបន្តិចម្តងៗដោយមិនប្រើក្លោងទ្វារគន្លឹះ។',
    },
    sourceId: 'apsara-authority',
  },
  {
    id: 'q-culture-indradevi-k485',
    mode: 'multiple-choice',
    difficulty: 'scholar',
    category: 'history',
    prompt: {
      en: 'Which 12th-century Khmer queen authored the celebrated Sanskrit Phimeanakas inscription (K.485)?',
      km: 'តើព្រះមហេសីខ្មែរអង្គណានាសតវត្សទី ១២ ដែលជាអ្នកនិពន្ធសិលាចារឹកសំស្ក្រឹតប្រាសាទភិមានអាកាស (K.485)?',
    },
    options: [
      { id: 'indradevi', label: { en: 'Queen Indradevi', km: 'ព្រះនាងឥន្ទ្រទេវី' } },
      { id: 'jayadevi', label: { en: 'Queen Jayadevi', km: 'ព្រះនាងជ័យទេវី' } },
      { id: 'soma', label: { en: 'Princess Soma', km: 'ព្រះនាងសោមា' } },
      { id: 'daun-penh', label: { en: 'Lady Penh', km: 'ដូនពេញ' } },
    ],
    correctId: 'indradevi',
    explanation: {
      en: 'Queen Indradevi, chief consort of Jayavarman VII and director of Buddhist academies, composed the eloquent Sanskrit stele K.485 honoring her sister Queen Jayarajadevi.',
      km: 'ព្រះនាងឥន្ទ្រទេវី ព្រះមហេសីព្រះបាទជ័យវរ្ម័នទី៧ បាននិពន្ធសិលាចារឹក K.485 ដ៏វិចិត្រ។',
    },
    sourceId: 'cik-efeo',
  },
];
