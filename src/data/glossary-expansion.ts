import type { GlossaryTerm } from '@/schemas/experiences.schema';

export const EXPANSION_GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'reach-theany',
    term: { en: 'Reach Theany (រាជធានី / Capital)', km: 'រាជធានី (Capital)' },
    category: 'geography',
    definition: {
      en: 'Official Khmer administrative designation reserved exclusively for Phnom Penh Capital (រាជធានីភ្នំពេញ), distinct from Cambodia’s 24 provinces (ខេត្ត / Khaet).',
      km: 'ឈ្មោះរដ្ឋបាលផ្លូវការសម្រាប់តែរាជធានីភ្នំពេញប៉ុណ្ណោះ ដើម្បីបែងចែកពីខេត្តទាំង ២៤ របស់កម្ពុជា។',
    },
  },
  {
    id: 'commune-sangkat',
    term: { en: 'Commune & Sangkat (Khum / Sangkat — ADM3)', km: 'ឃុំ និងសង្កាត់ (ADM3)' },
    category: 'geography',
    definition: {
      en: 'Third-level administrative division in Cambodia (1,652 units in the 2023 Gazetteer). Rural units are Khum (ឃុំ) and urban municipal/khan units are Sangkat (សង្កាត់).',
      km: 'ដែនដីរដ្ឋបាលថ្នាក់ទី៣ របស់កម្ពុជា (១,៦៥២ ឃុំ-សង្កាត់ ក្នុងបញ្ជីភូមិសាស្ត្រឆ្នាំ ២០២៣)។',
    },
  },
  {
    id: 'phum-village',
    term: { en: 'Village (Phum / ភូមិ — ADM4)', km: 'ភូមិ (ADM4)' },
    category: 'geography',
    definition: {
      en: 'Fourth-level local community settlement beneath a Commune or Sangkat (14,595 documented villages in the 2023 Cambodia Gazetteer).',
      km: 'អង្គភាពសហគមន៍មូលដ្ឋានថ្នាក់ទី៤ ចំណុះឃុំ ឬសង្កាត់ (មាន ១៤,៥៩៥ ភូមិក្នុងបញ្ជីឆ្នាំ ២០២៣)។',
    },
  },
  {
    id: 'chaktomuk',
    term: { en: 'Chaktomuk (Four-River Confluence / ចតុមុខ)', km: 'ចតុមុខ (ចំណុចប្រសព្វទន្លេបួនមុខ)' },
    category: 'geography',
    definition: {
      en: 'The X-shaped river junction in Phnom Penh where the Upper Mekong, Lower Mekong, Tonle Sap River, and Bassac River meet — governing Cambodia’s seasonal flood pulse.',
      km: 'ចំណុចប្រសព្វរវាងទន្លេមេគង្គលើ ទន្លេមេគង្គក្រោម ទន្លេសាប និងទន្លេបាសាក់ នៅមុខព្រះបរមរាជវាំងភ្នំពេញ។',
    },
  },
  {
    id: 'flood-pulse',
    term: { en: 'Tonle Sap Seasonal Flood Pulse', km: 'ចង្វាក់ទឹកជំនន់ប្រចាំឆ្នាំបឹងទន្លេសាប' },
    category: 'geography',
    definition: {
      en: 'The annual hydrological cycle in which high Mekong monsoon water reverses flow up the Tonle Sap River (May–Oct) and drains back out (Nov–Apr), quadrupling lake surface area.',
      km: 'វដ្តជលសាស្ត្រប្រចាំឆ្នាំដែលទឹកទន្លេមេគង្គហូរច្រាសចូលបឹងទន្លេសាបនារដូវវស្សា និងហូរត្រឡប់ចេញវិញនារដូវប្រាំង។',
    },
  },
  {
    id: 'ramsar-wetland',
    term: { en: 'Ramsar Wetland of International Importance', km: 'តំបន់ដីសើមរ៉ាមសារអន្តរជាតិ' },
    category: 'geography',
    definition: {
      en: 'Wetland ecosystem designated under the international Ramsar Convention; Cambodia’s Ramsar sites include Stung Treng Mekong wetlands, Boeng Chhmar, Prek Toal, Koh Kapik, and Stung Sen.',
      km: 'តំបន់ដីសើមមានសារៈសំខាន់អន្តរជាតិ ដូចជាតំបន់រ៉ាមសារស្ទឹងត្រែង បឹងឆ្មារ ព្រែកទាល់ និងកោះកាពិ។',
    },
  },
  {
    id: 'watershed',
    term: { en: 'Watershed / Catchment Basin (អាងទឹក)', km: 'អាងទឹក / អាងរងទឹកភ្លៀង' },
    category: 'geography',
    definition: {
      en: 'Geographic land area draining rainfall and streams into a shared river or lake system; over 85% of Cambodia lies within the Lower Mekong Basin.',
      km: 'ផ្ទៃដីដែលប្រមូលទឹកភ្លៀងហូរចូលប្រព័ន្ធទន្លេ ឬបឹងតែមួយ ដោយជាង ៨៥% នៃផ្ទៃដីកម្ពុជាស្ថិតក្នុងអាងទន្លេមេគង្គក្រោម។',
    },
  },
  {
    id: 'pediment-ho-cheang',
    term: { en: 'Pediment (Ho Cheang / ហោជាង)', km: 'ហោជាង (Pediment)' },
    category: 'architecture',
    definition: {
      en: 'Triangular or flame-arched carved stone gable crowning Khmer temple doorways and roofs, frequently depicting Hindu epics (Ramayana, Mahabharata) or Buddhist Jataka narratives.',
      km: 'ផ្ទាំងថ្មឆ្លាក់រាងត្រីកោណ ឬស្លឹកពោធិ៍នៅពីលើផ្តែរ និងដំបូលប្រាសាទ ដែលច្រើនឆ្លាក់រឿងរាមកេរ្តិ៍ ឬពុទ្ធប្រវត្តិ។',
    },
  },
  {
    id: 'lintel-phdaer',
    term: { en: 'Lintel (Phdaer / ផ្តែរ)', km: 'ផ្តែរ (Lintel)' },
    category: 'architecture',
    definition: {
      en: 'Horizontal load-bearing sandstone beam spanning directly above a temple entrance; its evolving floral garlands, kala faces, and deity scenes are the primary tool art historians use to date Khmer temples.',
      km: 'ធ្នឹមថ្មភក់ផ្តេកលើស៊ុមទ្វារប្រាសាទ ដែលក្បាច់ចម្លាក់លើផ្តែរជាមូលដ្ឋានសំខាន់បំផុតសម្រាប់កំណត់រចនាបថ និងកាលបរិច្ឆេទប្រាសាទខ្មែរ។',
    },
  },
  {
    id: 'naga-balustrade',
    term: { en: 'Naga Balustrade (បង្កាន់ដៃនាគ)', km: 'បង្កាន់ដៃនាគ (Naga Balustrade)' },
    category: 'architecture',
    definition: {
      en: 'Multi-headed mythical serpent railings (typically five, seven, or nine heads) framing Khmer temple causeways and bridges, symbolizing the rainbow bridge between the mortal and divine worlds.',
      km: 'បង្កាន់ដៃឆ្លាក់រូបនាគក្បាល ៥, ៧ ឬ ៩ តាមស្ពានហាលប្រាសាទ ដែលជានិមិត្តរូបស្ពានឥន្ទធនូតភ្ជាប់ឋានមនុស្ស និងឋានទេវតា។',
    },
  },
  {
    id: 'bannalai-library',
    term: { en: 'Library (Bannalai / បណ្ណាល័យ)', km: 'បណ្ណាល័យប្រាសាទ (Bannalai)' },
    category: 'architecture',
    definition: {
      en: 'Paired subsidiary rectangular sanctuaries flanking the main courtyard of Angkorian temples, often opening westward and thought to have stored sacred scriptures and ritual implements.',
      km: 'សំណង់ប្រាសាទរណបរាងចតុកោណនៅក្នុងបរិវេណប្រាសាទធំៗ សម្រាប់តម្កល់គម្ពីរ និងគ្រឿងសក្ការៈ។',
    },
  },
  {
    id: 'laterite',
    term: { en: 'Laterite (Thma Bay Kriem / ថ្មបាយក្រៀម)', km: 'ថ្មបាយក្រៀម (Laterite)' },
    category: 'architecture',
    definition: {
      en: 'Iron-rich reddish porous soil that hardens permanently upon exposure to air; extensively quarried by Angkorian engineers for temple foundations, outer enclosure walls, and bridges like Spean Praptos.',
      km: 'ថ្មធម្មជាតិសម្បូរជាតិដែកមានរន្ធតូចៗ ដែលខ្មែរបុរាណប្រើសម្រាប់គ្រឹះប្រាសាទ កំពែង និងស្ពានបុរាណ។',
    },
  },
  {
    id: 'apsara-devata',
    term: { en: 'Apsara & Devata (អប្សរា និងទេវតា)', km: 'អប្សរា និងទេវតា' },
    category: 'architecture',
    definition: {
      en: 'Celestial female figures carved on Khmer temple walls: Apsaras are depicted in dynamic dancing poses, while Devatas stand serenely in ornamental niches holding lotus blossoms.',
      km: 'រូបចម្លាក់ស្រីសួគ៌លើជញ្ជាំងប្រាសាទខ្មែរ៖ អប្សរាស្ថិតក្នុងកាយវិការរាំរស់រវើក ចំណែកទេវតាឈរយ៉ាងសុភាពកាន់ផ្កាឈូក។',
    },
  },
  {
    id: 'corbel-arch',
    term: { en: 'Corbel Arch / Vault (ដំបូលរៀបថ្មលយ)', km: 'ដំបូលរៀបថ្មលយ (Corbel Arch)' },
    category: 'architecture',
    definition: {
      en: 'Traditional Khmer masonry technique stepping successive horizontal courses of stone slightly inward until meeting at the apex, seen in temple galleries and Spean Praptos bridge.',
      km: 'បច្ចេកទេសរៀបថ្មដំបូលប្រាសាទ និងស្ពានបុរាណដោយដាក់ដុំថ្មលយចូលបន្តិចម្តងៗរហូតជិតកំពូល។',
    },
  },
  {
    id: 'arogyasala',
    term: { en: 'Arogyasala (អរោគ្យសាលា / Bayon Hospital)', km: 'អរោគ្យសាលា (មន្ទីរពេទ្យសម័យបាយ័ន)' },
    category: 'history',
    definition: {
      en: 'Public hospital chapels built across 102 locations during King Jayavarman VII’s reign (late 12th c.), dedicated to Bhaisajyaguru (the Healing Buddha) and open to all social classes.',
      km: 'មន្ទីរពេទ្យសាធារណៈចំនួន ១០២ កន្លែងដែលសាងសង់ក្នុងរាជ្យព្រះបាទជ័យវរ្ម័នទី៧ ដើម្បីព្យាបាលប្រជារាស្ត្រទូទៅដោយមិនរើសអើងវណ្ណៈ។',
    },
  },
  {
    id: 'dharmasala',
    term: { en: 'Dharmasala (ធម្មសាលា / Fire Shrine Resthouse)', km: 'ធម្មសាលា (ផ្ទះសំណាក់ផ្លូវហ្លួង)' },
    category: 'history',
    definition: {
      en: 'Stone resthouse chapels built roughly every 15 km along Angkorian royal highways under Jayavarman VII (121 documented in the Preah Khan stele) for pilgrims and travelers.',
      km: 'ផ្ទះសំណាក់ថ្មចំនួន ១២១ កន្លែងសាងសង់តាមបណ្ដោយផ្លូវហ្លួងសម័យអង្គរ សម្រាប់អ្នកដំណើរ និងធម្មយាត្រាឈប់សម្រាក។',
    },
  },
  {
    id: 'k-inscription',
    term: { en: '“K.” Corpus Inscription (សិលាចារឹកលេខកូដ K.)', km: 'សិលាចារឹកលេខកូដ K.' },
    category: 'history',
    definition: {
      en: 'Standard international inventory prefix (K. = Kambuja) cataloguing over 1,200 Sanskrit and Old Khmer stone inscriptions studied by EFEO and Cambodian epigraphists.',
      km: 'ប្រព័ន្ធលេខកូដស្តង់ដារអន្តរជាតិ (K. = កម្ពុជា) សម្រាប់ចុះបញ្ជីសិលាចារឹកថ្មសំស្ក្រឹត និងខ្មែរបុរាណជាង ១,២០០ ផ្ទាំង។',
    },
  },
  {
    id: 'coeng-subscript',
    term: { en: 'Coeng (ជើងព្យញ្ជនៈ / Khmer Subscript Consonant)', km: 'ជើងព្យញ្ជនៈ (Coeng)' },
    category: 'history',
    definition: {
      en: 'In Khmer script, an invisible Unicode joiner (U+17D2) converts the following consonant into a reduced subscript stacked beneath the base consonant — as in ត្បូងឃ្មុំ (ត+្+ប and ឃ+្+ម).',
      km: 'ក្នុងអក្សរខ្មែរ សញ្ញាជើង (U+17D2) ប្រែព្យញ្ជនៈបន្ទាប់ទៅជាជើងព្យញ្ជនៈនៅក្រោមព្យញ្ជនៈដើម ដូចជាក្នុងពាក្យ «ត្បូងឃ្មុំ»។',
    },
  },
  {
    id: 'pinpeat',
    term: { en: 'Pinpeat (វង់ភ្លេងពិណពាទ្យ)', km: 'វង់ភ្លេងពិណពាទ្យ (Pinpeat)' },
    category: 'history',
    definition: {
      en: 'Cambodia’s classical ceremonial percussion-and-wind ensemble accompanying Royal Ballet, Sbek Thom shadow theatre, Lkhon Khol, and temple ceremonies.',
      km: 'វង់ភ្លេងបុរាណខ្មែរប្រើសម្រាប់កំដររបាំព្រះរាជទ្រព្យ ល្ខោនស្បែកធំ ល្ខោនខោល និងពិធីសាសនាផ្សេងៗ។',
    },
  },
  {
    id: 'krama',
    term: { en: 'Krama (ក្រមាខ្មែរ)', km: 'ក្រមាខ្មែរ (UNESCO ២០២៤)' },
    category: 'history',
    definition: {
      en: 'Traditional hand-woven checkered cotton or silk scarf emblematic of Cambodian daily life and craftsmanship, inscribed on UNESCO Intangible Cultural Heritage in December 2024.',
      km: 'ក្រណាត់តម្បាញក្រឡាប្រពៃណីខ្មែរ ដែលត្រូវបានចុះបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ UNESCO ក្នុងខែធ្នូ ឆ្នាំ ២០២៤។',
    },
  },
  {
    id: 'corbelled-construction',
    term: { en: 'Corbelled Construction (ដំបូលថ្មតម្រួត)', km: 'ដំបូលថ្មតម្រួត (Corbelled Vault)' },
    category: 'architecture',
    definition: {
      en: 'Signature Khmer dry-stone vaulting method in which successive horizontal sandstone or laterite courses project slightly inward until meeting at the apex, used across temple galleries and bridges like Spean Praptos.',
      km: 'បច្ចេកទេសសាងសង់ដំបូល និងក្លោងទ្វារខ្មែរបុរាណដោយតម្រៀបជួរថ្មផ្តេកលយចូលបន្តិចម្តងៗរហូតដល់ជួបគ្នា ប្រើលើថែវប្រាសាទ និងស្ពានកំពង់ក្តី។',
    },
  },
  {
    id: 'devata',
    term: { en: 'Devata (ទេពធីតា / Standing Celestial Deity)', km: 'ទេពធីតា (Devata)' },
    category: 'architecture',
    definition: {
      en: 'Serene, standing female guardian deities carved in niches across Angkorian temples (nearly 1,800 unique figures at Angkor Wat alone), distinct from dynamic dancing apsaras.',
      km: 'ចម្លាក់ស្ត្រីទេវតាឈរស្ងៀមស្ងាត់តាមជញ្ជាំងប្រាសាទ (មានជិត ១.៨០០ អង្គនៅអង្គរវត្ត) ខុសពីអប្សរាដែលកំពុងរាំ។',
    },
  },
  {
    id: 'gallery',
    term: { en: 'Gallery (ថែវប្រាសាទ / Cloistered Corridor)', km: 'ថែវប្រាសាទ (Gallery)' },
    category: 'architecture',
    definition: {
      en: 'Continuous covered stone passageway enclosing Angkorian courtyards, famously displaying narrative bas-reliefs at Angkor Wat (600+ m) and the Bayon (1,200 m).',
      km: 'ផ្លូវដើរថ្មមានដំបូលព័ទ្ធជុំវិញបរិវេណប្រាសាទ ល្បីល្បាញដោយចម្លាក់រឿងប្រវែង ៦០០ ម៉ែត្រនៅអង្គរវត្ត និង ១.២០០ ម៉ែត្រនៅបាយ័ន។',
    },
  },
  {
    id: 'makara',
    term: { en: 'Makara (មករ / Mythical Aquatic Guardian)', km: 'មករ (Makara)' },
    category: 'architecture',
    definition: {
      en: 'Composite mythical aquatic creature (combining crocodile, elephant trunk, and lion traits) carved at the ends of Pre-Angkorian and Angkorian lintel arches, symbolizing cosmic water and renewal.',
      km: 'សត្វទេវកថាទឹកបុរាណដែលឆ្លាក់នៅចុងផ្ដែប្រាសាទសម័យមុនអង្គរ និងអង្គរ ជានិមិត្តរូបនៃទឹក និងការកើតឡើងវិញ។',
    },
  },
  {
    id: 'quincunx',
    term: { en: 'Quincunx (ប្រាង្គបញ្ចកោណ ៥ ប្រាង្គ)', km: 'ប្លង់ប្រាង្គប្រាំ (Quincunx)' },
    category: 'architecture',
    definition: {
      en: 'Sacred five-tower architectural arrangement—four corner towers around a taller central sanctuary—representing the five peaks of cosmic Mount Meru, perfected at Angkor Wat and Pre Rup.',
      km: 'ការរៀបចំប្រាង្គប្រាសាទប្រាំ (បួននៅជ្រុង និងមួយខ្ពស់បំផុតនៅកណ្តាល) តំណាងឱ្យកំពូលភ្នំព្រះសុមេរុទាំងប្រាំ ដូចនៅអង្គរវត្ត។',
    },
  },
  {
    id: 'anastylosis',
    term: { en: 'Anastylosis (បច្ចេកទេសជួសជុលអាណាស្ទីឡូស)', km: 'បច្ចេកទេសអាណាស្ទីឡូស (Anastylosis)' },
    category: 'architecture',
    definition: {
      en: 'Scientific archaeological restoration method—pioneered in Cambodia by Henri Marchal at Banteay Srei (1931–1936)—where collapsed stonework is cataloged, dismantled, structurally reinforced, and reassembled using original blocks.',
      km: 'វិធីសាស្ត្រជួសជុលប្រាសាទតាមវិទ្យាសាស្ត្រដោយចុះលេខ រុះរើ ពង្រឹងគ្រឹះ និងផ្គុំថ្មដើមឡើងវិញ អនុវត្តដំបូងនៅបន្ទាយស្រី។',
    },
  },
  {
    id: 'prang-lotus-tower',
    term: { en: 'Prang / Lotus Tower (ប្រាង្គផ្កាឈូក)', km: 'ប្រាង្គផ្កាឈូក (Lotus-Bud Tower)' },
    category: 'architecture',
    definition: {
      en: 'Curved, multi-tiered Khmer sanctuary spire tapering inward like an unopened lotus blossom—perfected at Angkor Wat and echoed in Phnom Penh’s 1958 Independence Monument.',
      km: 'កំពូលប្រាង្គប្រាសាទខ្មែររាងកោងរួមតូចឡើងលើដូចផ្កាឈូកក្រពុំ លេចធ្លោនៅអង្គរវត្ត និងវិមានឯករាជ្យ។',
    },
  },
  {
    id: 'sastra-sleuk-rith',
    term: { en: 'Sastra Sleuk Rith (សាស្ត្រាស្លឹករឹត / Palm-Leaf Manuscript)', km: 'សាស្ត្រាស្លឹករឹត (គម្ពីរស្លឹកទ្រាំង)' },
    category: 'history',
    definition: {
      en: 'Traditional Cambodian books inscribed with a metal stylus onto cured Corypha palm leaves and preserved in Buddhist monastery libraries, transmitting literature, medicine, and Buddhist scripture.',
      km: 'គម្ពីរសៀវភៅបុរាណខ្មែរចារលើស្លឹកទ្រាំង រក្សាទុកតាមវត្តអារាម ដើម្បីផ្ទេរអក្សរសាស្ត្រ ក្បួនថ្នាំ និងធម៌វិន័យ។',
    },
  },
  {
    id: 'pteah-khmer',
    term: { en: 'Pteah Khmer (ផ្ទះប្រពៃណីខ្មែរ / Elevated Timber House)', km: 'ផ្ទះប្រពៃណីខ្មែរ (Pteah Khmer)' },
    category: 'architecture',
    definition: {
      en: 'Traditional climate-adapted Cambodian wooden stilt architecture (including Pteah Roong, Pteah Peth, and Pteah Kantaing) elevated above seasonal floods with passive cross-ventilation.',
      km: 'ស្ថាបត្យកម្មផ្ទះឈើខ្ពស់ផុតពីដីប្រពៃណីខ្មែរ (ផ្ទះរោង ផ្ទះប៉ិត ផ្ទះកន្តាំង) ដែលសម្របខ្លួនតាមរដូវទឹកជំនន់ និងអាកាសធាតុក្តៅ។',
    },
  },
  {
    id: 'kroeung',
    term: { en: 'Kroeung (គ្រឿងបុក / Khmer Aromatic Herb Paste)', km: 'គ្រឿងបុក (Kroeung)' },
    category: 'history',
    definition: {
      en: 'Foundational mortar-pounded aromatic base of Khmer cuisine blending lemongrass, galangal, kaffir lime peel, turmeric, shallots, and garlic in balanced proportions.',
      km: 'គ្រឿងផ្សំមូលដ្ឋាននៃម្ហូបខ្មែរ បុកពីគល់ស្លឹកគ្រៃ រំដេង សំបកក្រូចសើច រមៀត ខ្ទឹមក្រហម និងខ្ទឹមស។',
    },
  },
  {
    id: 'chbab',
    term: { en: 'Chbab (ច្បាប់អប់រំ / Khmer Didactic Verse Codes)', km: 'ច្បាប់អប់រំ (Chbab)' },
    category: 'history',
    definition: {
      en: 'Classical Cambodian poetic genre offering ethical guidance, proverbs, and social wisdom—exemplified by Krom Ngoy’s Chbab Lboek Thmei and Chbab Ker Kal (1922).',
      km: 'ប្រភេទកំណាព្យអប់រំសីលធម៌បុរាណខ្មែរ ដូចជាច្បាប់ល្បើកថ្មី និងច្បាប់កេរកាលថ្មីរបស់កវីក្រមង៉ុយ។',
    },
  },
  {
    id: 'moat',
    term: { en: 'Moat / Kasen (កសិណទឹកប្រាសាទ)', km: 'កសិណទឹក / គូទឹកប្រាសាទ' },
    category: 'architecture',
    definition: {
      en: 'Wide water basin encircling Khmer sanctuaries (such as Angkor Wat’s 190 m moat) symbolizing the Cosmic Ocean while stabilizing groundwater beneath heavy sandstone foundations.',
      km: 'គូទឹកធំព័ទ្ធជុំវិញប្រាសាទខ្មែរ (ដូចជាគូទឹកទទឹង ១៩០ ម៉ែត្រនៅអង្គរវត្ត) តំណាងមហាសមុទ្រចក្រវាឡ និងជួយទប់លំនឹងគ្រឹះប្រាសាទ។',
    },
  },
];
