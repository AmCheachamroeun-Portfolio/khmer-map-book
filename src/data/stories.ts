import { EXPANSION_STORY_MAPS } from '@/data/stories-expansion';
import type { StoryMap } from '@/schemas/experiences.schema';

const BASE_STORY_MAPS: StoryMap[] = [
  {
    id: 'rise-and-legacy-of-angkor',
    title: {
      en: 'The Rise and Legacy of Angkor',
      km: 'ការរីកចម្រើន និងមរតកនៃអាណាចក្រអង្គរ',
    },
    subtitle: {
      en: 'From the sacred sandstone plateau of Phnom Kulen to the cosmic towers of Angkor Wat and Bayon',
      km: 'ពីខ្ពង់រាបស័ក្តិសិទ្ធិភ្នំគូលែន ដល់ប្រាង្គអង្គរវត្ត និងប្រាសាទបាយ័ន',
    },
    summary: {
      en: 'Trace six centuries of Khmer urbanism, hydraulic mastery, and monumental temple architecture across northern Siem Reap—beginning with the 802 CE consecration on Phnom Kulen and culminating in the walled metropolis of Angkor Thom.',
      km: 'តាមដានប្រវត្តិសាស្ត្រ ៦ សតវត្សនៃនគរូបនីយកម្ម វិស្វកម្មធារាសាស្ត្រ និងស្ថាបត្យកម្មប្រាសាទដ៏មហិមានៅខេត្តសៀមរាប។',
    },
    theme: { en: 'History & Architecture', km: 'ប្រវត្តិសាស្ត្រ និងស្ថាបត្យកម្ម' },
    estimatedMinutes: 6,
    coverLandmarkId: 'angkor-wat',
    chapters: [
      {
        id: 'kulen-birthplace',
        title: { en: 'I. Mahendraparvata on Phnom Kulen (802 CE)', km: '១. មហេន្ទ្របព៌តលើភ្នំគូលែន (គ.ស. ៨០២)' },
        body: {
          en: 'High on the forested sandstone plateau of Phnom Kulen, King Jayavarman II performed the consecration ritual of 802 CE that inaugurated the Angkorian polity. Beyond its sacred springs and the carved riverbed of Kbal Spean, Kulen supplied the quarried sandstone floated southward to build the great temples of the plain.',
          km: 'លើខ្ពង់រាបភ្នំគូលែន ព្រះបាទជ័យវរ្ម័នទី២ បានប្រារព្ធពិធីរាជាភិសេកឆ្នាំ ៨០២ ដែលជាការចាប់ផ្តើមនៃសម័យអង្គរ។ ភ្នំនេះក៏ជាប្រភពថ្មភក់សម្រាប់កសាងប្រាសាទធំៗផងដែរ។',
        },
        geographicNote: {
          en: 'Elevation ~487 m above the northern Siem Reap plain; headwaters feed the Siem Reap River.',
          km: 'កម្ពស់ប្រហែល ៤៨៧ ម៉ែត្រ និងជាប្រភពទឹកនៃស្ទឹងសៀមរាប។',
        },
        camera: { center: [104.10722, 13.56556], zoom: 11.4, pitch: 58, bearing: -20 },
        enable3D: true,
        highlightLandmarkId: 'phnom-kulen',
        photoLandmarkId: 'phnom-kulen',
      },
      {
        id: 'roluos-pioneers',
        title: { en: 'II. Hariharalaya & The First Temple-Mountain (879–893 CE)', km: '២. ហរិហរាល័យ និងប្រាសាទភ្នំដំបូង (គ.ស. ៨៧៩–៨៩៣)' },
        body: {
          en: 'Descending to the fertile lowlands near Tonle Sap, Indravarman I established Hariharalaya (modern Roluos). Here, Khmer architects transitioned from brick ancestor shrines at Preah Ko (879 CE) to the five-tiered sandstone pyramid of Bakong (881 CE) and built the Indratataka reservoir—setting the blueprint for hydraulic urbanism.',
          km: 'ព្រះបាទឥន្ទ្រវរ្ម័នទី១ បានស្ថាបនារាជធានីហរិហរាល័យ (រលួស) ដោយកសាងប្រាសាទព្រះគោ (៨៧៩) និងប្រាសាទភ្នំថ្មភក់ដំបូងគេគឺប្រាសាទបាគង (៨៨១)។',
        },
        camera: { center: [103.97389, 13.33583], zoom: 13.2, pitch: 48, bearing: 10 },
        enable3D: false,
        highlightLandmarkId: 'bakong',
        photoLandmarkId: 'bakong',
      },
      {
        id: 'banteay-srei-artistry',
        title: { en: 'III. Rose Sandstone Filigree at Banteay Srei (967 CE)', km: '៣. ក្បាច់ចម្លាក់ថ្មភក់ផ្កាឈូកនៅបន្ទាយស្រី (គ.ស. ៩៦៧)' },
        body: {
          en: 'North of the main capital, royal counselor Yajnavaraha commissioned Banteay Srei from fine-grained pink sandstone. Its compact scale allowed sculptors to achieve extraordinary three-dimensional depth across Ramayana pediments and floral colonettes.',
          km: 'ព្រាហ្មណ៍យជ្ញវរាហៈបានកសាងប្រាសាទបន្ទាយស្រីពីថ្មភក់ផ្កាឈូក ដែលមានចម្លាក់ល្អិតល្អន់ និងជ្រៅបំផុតក្នុងសិល្បៈខ្មែរ។',
        },
        camera: { center: [103.96306, 13.59889], zoom: 13.6, pitch: 45, bearing: 0 },
        enable3D: false,
        highlightLandmarkId: 'banteay-srei',
        photoLandmarkId: 'banteay-srei',
      },
      {
        id: 'angkor-wat-apogee',
        title: { en: 'IV. Cosmic Symmetry at Angkor Wat (Early 12th Century)', km: '៤. កំពូលស្ថាបត្យកម្មអង្គរវត្ត (ដើមសតវត្សទី១២)' },
        body: {
          en: 'Under Suryavarman II, Khmer stone engineering reached its apogee. Enclosed by a 190-meter moat stabilizing the surrounding soil, Angkor Wat’s five lotus towers rise in harmonic proportion above over 600 meters of sculpted narrative galleries.',
          km: 'ក្រោមរាជ្យព្រះបាទសូរ្យវរ្ម័នទី២ ប្រាសាទអង្គរវត្តត្រូវបានកសាងឡើងដោយមានគូទឹកទទឹង ១៩០ ម៉ែត្រ ប្រាង្គប្រាំ និងថែវចម្លាក់ប្រវែងជាង ៦០០ ម៉ែត្រ។',
        },
        historicalNote: {
          en: 'Transitioned peacefully into a Theravada Buddhist sanctuary by the 16th century and remained in continuous reverence.',
          km: 'បានប្រែក្លាយជាទីសក្ការៈពុទ្ធសាសនាថេរវាទចាប់ពីសតវត្សទី១៦ ដោយមិនដែលត្រូវបានបោះបង់ទាំងស្រុងឡើយ។',
        },
        camera: { center: [103.86699, 13.41247], zoom: 14.2, pitch: 52, bearing: -18 },
        enable3D: true,
        highlightLandmarkId: 'angkor-wat',
        photoLandmarkId: 'angkor-wat',
      },
      {
        id: 'bayon-angkor-thom',
        title: { en: 'V. The Walled City of Angkor Thom & Bayon (Late 12th Century)', km: '៥. ក្រុងអង្គរធំ និងប្រាសាទបាយ័ន (ចុងសតវត្សទី១២)' },
        body: {
          en: 'King Jayavarman VII fortified a 9-square-kilometer royal city centered on the enigmatic face towers of Bayon, while surrounding the plain with great Mahayana Buddhist monasteries—Ta Prohm, Preah Khan, and the healing island shrine of Neak Pean.',
          km: 'ព្រះបាទជ័យវរ្ម័នទី៧ បានកសាងក្រុងអង្គរធំ ប្រាសាទបាយ័ន តាព្រហ្ម ព្រះខ័ន និងនាគព័ន្ធ ជាមជ្ឈមណ្ឌលព្រះពុទ្ធសាសនាមហាយានដ៏ធំធេង។',
        },
        camera: { center: [103.85889, 13.44125], zoom: 14.0, pitch: 54, bearing: 22 },
        enable3D: true,
        highlightLandmarkId: 'bayon',
        photoLandmarkId: 'bayon',
      },
    ],
    sourceIds: ['unesco-angkor', 'apsara-authority'],
  },
  {
    id: 'following-the-mekong',
    title: {
      en: 'Following the Mekong Through Cambodia',
      km: 'ដំណើរតាមដងទន្លេមេគង្គឆ្លងកាត់កម្ពុជា',
    },
    subtitle: {
      en: 'From thundering border rapids and Ramsar flooded forests to dolphin pools and the four-river capital',
      km: 'ពីទឹកជ្រោះព្រំដែន និងព្រៃលិចទឹករ៉ាមសារ រហូតដល់អន្លង់ផ្សោត និងរាជធានីចតុមុខ',
    },
    summary: {
      en: 'Follow nearly 500 kilometers of the mighty Mekong River as it enters Cambodia from Laos, nourishes globally vital freshwater ecosystems in Stung Treng and Kratie, and meets the Tonle Sap and Bassac at Phnom Penh.',
      km: 'ស្វែងយល់ពីដងទន្លេមេគង្គប្រវែងជិត ៥០០ គ.ម ឆ្លងកាត់ខេត្តស្ទឹងត្រែង ក្រចេះ កំពង់ចាម រហូតដល់ចំណុចប្រសព្វចតុមុខនៅភ្នំពេញ។',
    },
    theme: { en: 'Rivers & Ecology', km: 'ទន្លេ និងប្រព័ន្ធអេកូឡូស៊ី' },
    estimatedMinutes: 5,
    coverLandmarkId: 'mekong-stung-treng',
    chapters: [
      {
        id: 'mekong-stung-treng-ramsar',
        title: { en: 'I. Flooded Forests of Stung Treng', km: '១. ព្រៃលិចទឹករ៉ាមសារខេត្តស្ទឹងត្រែង' },
        body: {
          en: 'Entering northern Cambodia past the border cascades of Preah Nimith, the Mekong spreads across braided rocky islands and gnarled flooded trees protected as a 14,600-hectare Ramsar Wetland of International Importance.',
          km: 'ហូរចូលភាគខាងជើងកម្ពុជា ទន្លេមេគង្គបង្កើតជាប្រព័ន្ធកោះខ្សាច់ និងព្រៃលិចទឹកដ៏សម្បូរជីវចម្រុះទំហំ ១៤,៦០០ ហិកតា។',
        },
        camera: { center: [105.97333, 13.76], zoom: 10.6, pitch: 46, bearing: -12 },
        enable3D: true,
        highlightLandmarkId: 'mekong-stung-treng',
        photoLandmarkId: 'mekong-stung-treng',
      },
      {
        id: 'kampi-dolphins-kratie',
        title: { en: 'II. Sanctuary of the Mekong Irrawaddy Dolphins', km: '២. ជម្រកសត្វផ្សោតទឹកសាបកាំពី ខេត្តក្រចេះ' },
        body: {
          en: 'In deep rocky pools north of Kratie town—especially at Kampi—survives the last remaining Mekong River population of critically endangered Irrawaddy dolphins, protected daily by community river guards.',
          km: 'នៅអន្លង់ទឹកជ្រៅកាំពីភាគខាងជើងក្រុងក្រចេះ គឺជាជម្រកដ៏សំខាន់បំផុតនៃសត្វផ្សោតទឹកសាបទន្លេមេគង្គដែលកំពុងរងគ្រោះជិតផុតពូជ។',
        },
        camera: { center: [106.01806, 12.61639], zoom: 11.8, pitch: 42, bearing: 15 },
        enable3D: false,
        highlightLandmarkId: 'kampi-mekong-dolphins',
        photoLandmarkId: 'kampi-mekong-dolphins',
      },
      {
        id: 'kampong-cham-islands',
        title: { en: 'III. Red-Soil Banks & Koh Pen Bamboo Craft', km: '៣. ដីក្រហមកំពង់ចាម និងស្ពានឫស្សីកោះប៉ែន' },
        body: {
          en: 'Sweeping past the 7th-century hilltop sanctuary of Phnom Hanchey into Kampong Cham, the Mekong broadens into fertile agricultural islands where dry-season bamboo bridges and ancient Wat Nokor reflect centuries of river life.',
          km: 'ហូរឆ្លងកាត់ភ្នំហាន់ជ័យចូលមកកំពង់ចាម ទន្លេមេគង្គផ្តល់ដីល្បាប់ដ៏មានជីជាតិ កោះប៉ែន និងប្រាសាទវត្តនគរបាជ័យ។',
        },
        camera: { center: [105.47167, 11.98139], zoom: 11.8, pitch: 40, bearing: -10 },
        enable3D: false,
        highlightLandmarkId: 'koh-pen-bridge',
        photoLandmarkId: 'koh-pen-bridge',
      },
      {
        id: 'chaktomuk-confluence',
        title: { en: 'IV. Chaktomuk: Where Four Waterways Meet', km: '៤. ចំណុចប្រសព្វទន្លេចតុមុខ ភ្នំពេញ' },
        body: {
          en: 'At Phnom Penh, the Upper Mekong meets the Tonle Sap River and divides into the Lower Mekong and Bassac—forming the historic Chaktomuk (“Four Faces”) nexus fronting the Royal Palace.',
          km: 'នៅរាជធានីភ្នំពេញ ទន្លេមេគង្គជួបនឹងទន្លេសាប និងបំបែកជាទន្លេបាសាក់ បង្កើតជាចំណុចប្រសព្វចតុមុខនៅខាងមុខព្រះបរមរាជវាំង។',
        },
        camera: { center: [104.93139, 11.56389], zoom: 12.6, pitch: 48, bearing: -25 },
        enable3D: true,
        highlightLandmarkId: 'royal-palace',
        photoLandmarkId: 'royal-palace',
      },
    ],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
  },
  {
    id: 'sacred-capitals-beyond-angkor',
    title: {
      en: 'Sacred Capitals Beyond Angkor',
      km: 'រាជធានីបុរាណក្រៅតំបន់អង្គរ',
    },
    subtitle: {
      en: 'Two millennia of Khmer centers from Funan’s delta canals to Chenla, Koh Ker, and royal Oudong',
      km: 'ប្រវត្តិរាជធានីខ្មែររាប់ពាន់ឆ្នាំពីអង្គរបុរី សំបូរព្រៃគុក កោះកេរ ដល់ភ្នំឧត្តុង្គ',
    },
    summary: {
      en: 'Cambodia’s monumental heritage spans far wider than Siem Reap. Journey chronologically across four other historic capitals—from 6th-century Funan shrines in Takeo to the UNESCO pyramid city of Koh Ker and 17th-century Oudong.',
      km: 'មរតកប្រវត្តិសាស្ត្រខ្មែរលាតសន្ធឹងទូទាំងប្រទេស ពីប្រាសាទភ្នំដា សំបូរព្រៃគុក កោះកេរ ប្រាសាទព្រះវិហារ ដល់ភ្នំឧត្តុង្គ។',
    },
    theme: { en: 'Ancient Capitals', km: 'រាជធានីបុរាណ' },
    estimatedMinutes: 6,
    coverLandmarkId: 'koh-ker',
    chapters: [
      {
        id: 'angkor-borei-phnom-da',
        title: { en: 'I. Angkor Borei & Phnom Da — Cradle of Funan', km: '១. អង្គរបុរី និងភ្នំដា — ទឹកដីហ្វូណន' },
        body: {
          en: 'In southern Takeo’s seasonally flooded delta plain, archaeologists have traced urban settlement at Angkor Borei back to ~400 BCE, crowned by the early sandstone statuary and hilltop sanctuary of Phnom Da.',
          km: 'នៅខេត្តតាកែវ ស្ថានីយអង្គរបុរី និងភ្នំដាជាប្រភពនៃស្ថាបត្យកម្ម និងចម្លាក់បដិមាដំបូងបំផុតនៃអរិយធម៌ខ្មែរ។',
        },
        camera: { center: [104.98528, 10.95889], zoom: 11.4, pitch: 45, bearing: 0 },
        enable3D: false,
        highlightLandmarkId: 'phnom-da',
        photoLandmarkId: 'phnom-da',
      },
      {
        id: 'ishanapura-sambor',
        title: { en: 'II. Ishanapura (Sambor Prei Kuk) — Chenla Brick Metropolis', km: '២. ឦសានបុរៈ (សំបូរព្រៃគុក) — សម័យចេនឡា' },
        body: {
          en: 'Along the Stung Sen River in Kampong Thom, King Ishanavarman I built over a hundred forested brick sanctuaries—introducing octagonal towers and decorative lintels that directly inspired Angkor.',
          km: 'នៅខេត្តកំពង់ធំ ព្រះបាទឦសានវរ្ម័នទី១ បានកសាងប្រាសាទឥដ្ឋជាង ១០០ រួមទាំងប្រាង្គប្រាំបីជ្រុងដ៏កម្រ។',
        },
        camera: { center: [105.04194, 12.86806], zoom: 12.6, pitch: 45, bearing: 10 },
        enable3D: false,
        highlightLandmarkId: 'sambor-prei-kuk',
        photoLandmarkId: 'sambor-prei-kuk',
      },
      {
        id: 'koh-ker-pyramid',
        title: { en: 'III. Lingapura (Koh Ker) — The 10th-Century Pyramid Capital', km: '៣. លិង្គបុរៈ (កោះកេរ) — រាជធានីប្រាង្គប្រាំពីរជាន់' },
        body: {
          en: 'From 928 to 944 CE, Jayavarman IV shifted the Khmer Empire’s court northeast into Preah Vihear’s woodland, raising the dramatic 36-meter seven-tiered sandstone pyramid of Prasat Thom.',
          km: 'ពីឆ្នាំ ៩២៨ ដល់ ៩៤៤ ព្រះបាទជ័យវរ្ម័នទី៤ បានផ្លាស់រាជធានីទៅកោះកេរ និងកសាងប្រាសាទប្រាង្គ ៧ ជាន់កម្ពស់ ៣៦ ម៉ែត្រ។',
        },
        camera: { center: [104.53722, 13.78306], zoom: 12.6, pitch: 52, bearing: -15 },
        enable3D: true,
        highlightLandmarkId: 'koh-ker',
        photoLandmarkId: 'koh-ker',
      },
      {
        id: 'preah-vihear-cliff',
        title: { en: 'IV. Preah Vihear — Sanctuary on the Dangrek Cliff', km: '៤. ប្រាសាទព្រះវិហារលើច្រាំងភ្នំដងរែក' },
        body: {
          en: 'Standing 525 meters above the northern plains on the Dangrek escarpment, Preah Vihear stretches 800 meters along an ascending mountain axis dedicated to Shiva as Lord of the Summit.',
          km: 'ស្ថិតនៅកម្ពស់ ៥២៥ ម៉ែត្រលើជួរភ្នំដងរែក ប្រាសាទព្រះវិហារជាស្នាដៃស្ថាបត្យកម្មភ្នំដ៏អស្ចារ្យចុះបញ្ជី UNESCO ឆ្នាំ ២០០៨។',
        },
        camera: { center: [104.68028, 14.39083], zoom: 12.8, pitch: 62, bearing: 15 },
        enable3D: true,
        highlightLandmarkId: 'preah-vihear-temple',
        photoLandmarkId: 'preah-vihear-temple',
      },
      {
        id: 'oudong-royal-ridge',
        title: { en: 'V. Oudong — Post-Angkorian Royal Ridge (1618–1866)', km: '៥. ភ្នំឧត្តុង្គ — រាជធានីក្រោយអង្គរ (១៦១៨–១៨៦៦)' },
        body: {
          en: 'After Angkor, Cambodia’s royal capitals moved southward to Longvek and the twin hills of Oudong in Kandal, whose skyline of carved royal stupas overlooks the central plains toward modern Phnom Penh.',
          km: 'ក្រោយសម័យអង្គរ ភ្នំឧត្តុង្គបានក្លាយជារាជធានីកម្ពុជាអស់ជាង ២ សតវត្ស មុននឹងផ្លាស់មករាជធានីភ្នំពេញក្នុងឆ្នាំ ១៨៦៦។',
        },
        camera: { center: [104.74972, 11.82528], zoom: 12.4, pitch: 50, bearing: -12 },
        enable3D: true,
        highlightLandmarkId: 'oudong',
        photoLandmarkId: 'oudong',
      },
    ],
    sourceIds: ['unesco-sambor', 'unesco-koh-ker', 'unesco-preah-vihear', 'unesco-tentative-kh'],
  },
  {
    id: 'pulse-of-tonle-sap',
    title: {
      en: 'The Seasonal Pulse of Tonle Sap',
      km: 'ចង្វាក់ធម្មជាតិនៃបឹងទន្លេសាប',
    },
    subtitle: {
      en: 'How Southeast Asia’s greatest reversing lake sustains flooded forests, waterbirds, and floating towns',
      km: 'បឹងទឹកសាបដ៏ធំបំផុតនៅអាស៊ីអាគ្នេយ៍ដែលចិញ្ចឹមព្រៃលិចទឹក សត្វស្លាប និងភូមិបណ្តែតទឹក',
    },
    summary: {
      en: 'Explore the hydrological heartbeat of Cambodia: twice every year the Tonle Sap River reverses direction, expanding the lake fivefold to nourish fisheries, Prek Toal’s waterbird rookeries, and floating communities.',
      km: 'ស្វែងយល់ពីបាតុភូតទឹកហូរច្រាសនៃបឹងទន្លេសាប ដែលផ្តល់ជីវិតដល់ជលផល សត្វស្លាបព្រែកទាល់ និងសហគមន៍បណ្តែតទឹក។',
    },
    theme: { en: 'Water & Biosphere', km: 'ទឹក និងជីវមណ្ឌល' },
    estimatedMinutes: 4,
    coverLandmarkId: 'tonle-sap',
    chapters: [
      {
        id: 'great-lake-heart',
        title: { en: 'I. The Reversing Great Lake', km: '១. បឹងទន្លេសាបដ៏អស្ចារ្យ' },
        body: {
          en: 'During the southwest monsoon, Mekong floodwaters push northward up the Tonle Sap River, expanding the lake from ~2,500 km² to up to 16,000 km² across five bordering provinces.',
          km: 'នៅរដូវវស្សា ទឹកទន្លេមេគង្គហូរចូលបឹងទន្លេសាប ធ្វើឱ្យផ្ទៃបឹងរីកធំពីប្រហែល ២,៥០០ គ.ម² ដល់ ១៦,០០០ គ.ម²។',
        },
        camera: { center: [104.06667, 12.88333], zoom: 8.8, pitch: 38, bearing: 0 },
        enable3D: false,
        highlightLandmarkId: 'tonle-sap',
        photoLandmarkId: 'tonle-sap',
      },
      {
        id: 'prek-toal-sanctuary',
        title: { en: 'II. Canopy Rookeries of Prek Toal', km: '២. ជម្រកសត្វស្លាបព្រែកទាល់' },
        body: {
          en: 'At the lake’s northwestern edge in Battambang, Prek Toal protects inundated swamp forest where spot-billed pelicans, milky storks, and greater adjutants nest in the dry season.',
          km: 'នៅព្រែកទាល់ ខេត្តបាត់ដំបង ព្រៃលិចទឹកជាជម្រកពងកូនដ៏សំខាន់នៃសត្វទុងប្រផេះ ត្រដក់ និងសត្វស្លាបទឹកកម្រ។',
        },
        camera: { center: [103.66667, 13.23333], zoom: 10.6, pitch: 40, bearing: -15 },
        enable3D: false,
        highlightLandmarkId: 'prek-toal',
        photoLandmarkId: 'prek-toal',
      },
      {
        id: 'kampong-luong-floating',
        title: { en: 'III. Living on Water at Kampong Luong', km: '៣. ជីវភាពលើទឹកនៅកំពង់ហ្លួង' },
        body: {
          en: 'Along the southwestern shore in Pursat, the entire floating town of Kampong Luong—complete with schools, workshops, and pagodas—migrates smoothly with the expanding and receding lake margin.',
          km: 'ភូមិបណ្តែតទឹកកំពង់ហ្លួងខេត្តពោធិ៍សាត់ផ្លាស់ទីតាមនីវ៉ូទឹកឡើងចុះជារៀងរាល់រដូវ។',
        },
        camera: { center: [104.21083, 12.57361], zoom: 11.4, pitch: 42, bearing: 12 },
        enable3D: false,
        highlightLandmarkId: 'kampong-luong',
        photoLandmarkId: 'kampong-luong',
      },
    ],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
  },
  {
    id: 'cardamom-to-gulf',
    title: {
      en: 'From Cardamom Rainforests to the Gulf',
      km: 'ពីព្រៃជួរភ្នំក្រវាញ ដល់ឈូងសមុទ្រថៃ',
    },
    subtitle: {
      en: 'Cambodia’s dramatic southwestern elevation drop from 1,813 m peaks to mangroves and coral islands',
      km: 'សណ្ឋានដីភាគនិរតីពីកំពូលភ្នំឱរ៉ាល់ ១,៨១៣ ម៉ែត្រ ចុះដល់ព្រៃកោងកាង និងកោះសមុទ្រ',
    },
    summary: {
      en: 'Experience Cambodia’s steepest ecological gradient in 3D terrain: descending from Phnom Aural and misty Cardamom rainforests through coastal mangroves and Bokor Mountain out to Koh Rong’s turquoise coral reefs.',
      km: 'ទស្សនាទេសភាព 3D ពីកំពូលភ្នំឱរ៉ាល់ ជួរភ្នំក្រវាញ ព្រៃកោងកាងពាមក្រសោប ភ្នំបូកគោ រហូតដល់កោះរ៉ុង។',
    },
    theme: { en: 'Mountains & Coast', km: 'ភ្នំ និងឆ្នេរសមុទ្រ' },
    estimatedMinutes: 5,
    coverLandmarkId: 'koh-rong',
    chapters: [
      {
        id: 'phnom-aural-summit',
        title: { en: 'I. Phnom Aural — Cambodia’s Highest Peak (1,813 m)', km: '១. ភ្នំឱរ៉ាល់ — កំពូលភ្នំខ្ពស់ជាងគេ (១,៨១៣ ម៉ែត្រ)' },
        body: {
          en: 'Rising sharply out of Kampong Speu’s eastern plains, Phnom Aural anchors the eastern Cardamom massif with cloud-shrouded granite slopes and headwater forests.',
          km: 'ភ្នំឱរ៉ាល់ជាកំពូលភ្នំខ្ពស់ជាងគេបំផុតនៅកម្ពុជា ដែលគ្របដណ្តប់ដោយព្រៃស្រោងអ័ព្ទ និងជាប្រភពទឹកដ៏សំខាន់។',
        },
        camera: { center: [104.17167, 12.03222], zoom: 10.6, pitch: 62, bearing: -25 },
        enable3D: true,
        highlightLandmarkId: 'phnom-aural',
        photoLandmarkId: 'phnom-aural',
      },
      {
        id: 'peam-krasaop-mangroves',
        title: { en: 'II. Cardamom Rivers to Peam Krasaop Mangroves', km: '២. ពីជួរភ្នំក្រវាញដល់ព្រៃកោងកាងពាមក្រសោប' },
        body: {
          en: 'Monsoon rains exceeding 3,000 mm annually rush down Cardamom gorges into Koh Kong’s sprawling 23,750-hectare Peam Krasaop coastal mangrove labyrinth.',
          km: 'ទឹកភ្លៀងជួរភ្នំក្រវាញហូរចុះចិញ្ចឹមព្រៃកោងកាងពាមក្រសោបដ៏ធំនៅខេត្តកោះកុង។',
        },
        camera: { center: [103.00556, 11.53694], zoom: 11.0, pitch: 54, bearing: 20 },
        enable3D: true,
        highlightLandmarkId: 'peam-krasaop',
        photoLandmarkId: 'peam-krasaop',
      },
      {
        id: 'bokor-escarpment',
        title: { en: 'III. Bokor Mountain Overlooking Kampot Bay', km: '៣. ភ្នំបូកគោមើលឃើញឈូងសមុទ្រកំពត' },
        body: {
          en: 'At the southern edge of the Elephant Mountains, Bokor plateau towers 1,081 meters directly above coastal pepper farms and salt pans in Kampot.',
          km: 'ខ្ពង់រាបភ្នំបូកគោកម្ពស់ ១,០៨១ ម៉ែត្រឈរខ្ពស់ផុតឆ្នេរសមុទ្រ និងចម្ការម្រេចខេត្តកំពត។',
        },
        camera: { center: [104.02528, 10.62583], zoom: 11.2, pitch: 60, bearing: -30 },
        enable3D: true,
        highlightLandmarkId: 'bokor-mountain',
        photoLandmarkId: 'bokor-mountain',
      },
      {
        id: 'koh-rong-archipelago',
        title: { en: 'IV. Koh Rong Marine National Park', km: '៤. ឧទ្យានជាតិសមុទ្រកោះរ៉ុង' },
        body: {
          en: 'Offshore in the Gulf of Thailand, Koh Rong and Koh Rong Samloem shelter rainforest hills, white-sand bays, seagrass beds, and vibrant fringing coral reefs.',
          km: 'កោះរ៉ុង និងកោះរ៉ុងសន្លឹមការពារឆ្នេរខ្សាច់សក្បុស ព្រៃកោះ និងប្រព័ន្ធផ្កាថ្មដ៏សម្បូរបែប។',
        },
        camera: { center: [103.29, 10.68], zoom: 11.4, pitch: 48, bearing: 15 },
        enable3D: false,
        highlightLandmarkId: 'koh-rong',
        photoLandmarkId: 'koh-rong',
      },
    ],
    sourceIds: ['moe-cambodia', 'odc-cambodia'],
  },
];

export const STORY_MAPS: StoryMap[] = [...BASE_STORY_MAPS, ...EXPANSION_STORY_MAPS];
