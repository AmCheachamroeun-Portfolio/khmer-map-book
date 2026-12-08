import museumMediaRaw from '@/data/generated/museum-media.json';
import type { MuseumArtifact } from '@/schemas/experiences.schema';

type MuseumMediaMap = Record<
  string,
  {
    src: string;
    thumbSrc: string;
    width: number;
    height: number;
    photographer: string;
    license: string;
    sourceUrl: string;
    wikimediaFile: string;
  }
>;

export const MUSEUM_MEDIA = museumMediaRaw as unknown as MuseumMediaMap;

export const MUSEUM_ARTIFACTS: MuseumArtifact[] = [
  {
    id: 'khmer-garuda-finial-12c',
    title: {
      en: 'Bronze Finial in the Form of Garuda',
      km: 'ចុងស្នែងគ្រុឌសំរឹទ្ធខ្មែរ',
    },
    category: 'bronze',
    periodId: 'bayon-late-angkor',
    dateLabel: { en: '12th–13th Century CE (Bayon Period)', km: 'សតវត្សទី១២–១៣ (សម័យបាយ័ន)' },
    material: { en: 'Cast Bronze with aged patina', km: 'សំរឹទ្ធចាក់ពុម្ព' },
    originLabel: { en: 'Cambodia (Angkor / Bayon cultural sphere)', km: 'កម្ពុជា (សម័យអង្គរ-បាយ័ន)' },
    holdingInstitution: {
      en: 'Minneapolis Institute of Art (Accession #1780) · Interactive CC0 3D Scan',
      km: 'វិទ្យាស្ថានសិល្បៈ Minneapolis (លេខកំណត់ត្រា 1780) · ស្កេន 3D CC0',
    },
    summary: {
      en: 'Authentic surface-scanned cast bronze ceremonial finial depicting Garuda—the avian mount of Vishnu and protective solar emblem—originally fitted atop a royal palanquin shaft or processional banner.',
      km: 'វត្ថុបុរាណសំរឹទ្ធសម័យបាយ័នរូបគ្រុឌ ដែលធ្លាប់ស៊កលើចុងដងស្នែង ឬបង្គោលដង្ហែក្បួនរាជវង្សសម័យអង្គរ។',
    },
    culturalSignificance: {
      en: 'Echoes the monumental sandstone Garudas carved around Preah Khan and the Terrace of the Elephants; inspectable in full interactive 3D with camera viewpoints and architectural annotations.',
      km: 'ឆ្លុះបញ្ចាំងពីសិល្បៈចាក់សំរឹទ្ធដ៏ខ្ពស់សម័យព្រះបាទជ័យវរ្ម័នទី៧ និងអាចបង្វិលទស្សនាជាទម្រង់ 3D ផ្ទាល់បាន។',
    },
    modelId: 'khmer-garuda-finial-12c',
    fallbackPhotoLandmarkId: 'national-museum-of-cambodia',
    relatedLandmarkIds: ['national-museum-of-cambodia', 'bayon', 'preah-khan'],
    sourceUrl: 'https://collections.artsmia.org/art/1780/terminal-in-the-form-of-garuda-cambodia',
    license: 'CC0 1.0 Universal (Public Domain)',
  },
  {
    id: 'naga-enthroned-buddha-12c',
    title: {
      en: 'Naga-Enthroned Buddha (Mucalinda)',
      km: 'ព្រះពុទ្ធប្រក់នាគ (មុចលិន្ទ)',
    },
    category: 'sculpture',
    periodId: 'classical-angkor',
    dateLabel: { en: '12th Century CE (Angkor Wat Period)', km: 'សតវត្សទី១២ (សម័យអង្គរវត្ត)' },
    material: { en: 'Carved Sandstone', km: 'ថ្មភក់ឆ្លាក់' },
    originLabel: { en: 'Angkor region, Cambodia', km: 'តំបន់អង្គរ ប្រទេសកម្ពុជា' },
    holdingInstitution: {
      en: 'Cleveland Museum of Art (Accession 1963.263 · Open Access)',
      km: 'សារមន្ទីរសិល្បៈ Cleveland (1963.263 · CC0)',
    },
    summary: {
      en: 'A serene crowned Buddha seated in meditation (dhyana mudra) upon the stacked coils of the seven-headed Naga king Mucalinda, whose fanned hood shelters the Buddha from a torrential monsoon storm.',
      km: 'ព្រះពុទ្ធរូបគង់សមាធិលើខ្នងនាគរាជមុចលិន្ទក្បាលប្រាំពីរ ជាទម្រង់បដិមាដ៏ពិសិដ្ឋ និងលេចធ្លោបំផុតក្នុងសិល្បៈពុទ្ធសាសនាខ្មែរ។',
    },
    culturalSignificance: {
      en: 'The Naga-protected Buddha became the signature iconographic image of Cambodian Buddhism from the 12th century onward.',
      km: 'ជានិមិត្តរូបដ៏សំខាន់បំផុតនៃសិល្បៈព្រះពុទ្ធសាសនាខ្មែរតាំងពីសតវត្សទី១២។',
    },
    mediaKey: 'naga-enthroned-buddha-12c',
    relatedLandmarkIds: ['bayon', 'angkor-wat', 'national-museum-of-cambodia'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cambodia,_Angkor,_Angkor_Wat_Period,_12th_century_-_Naga-Enthroned_Buddha_-_1963.263_-_Cleveland_Museum_of_Art.tif',
    license: 'CC0 1.0 Universal',
  },
  {
    id: 'eight-armed-avalokiteshvara-bayon',
    title: {
      en: 'Eight-Armed Bodhisattva Avalokiteshvara',
      km: 'ព្រះពោធិសត្វលោកេស្វរៈព្រះហស្តប្រាំបី',
    },
    category: 'bronze',
    periodId: 'bayon-late-angkor',
    dateLabel: { en: 'c. Late 12th – Early 13th Century CE', km: 'ចុងសតវត្សទី១២ – ដើមសតវត្សទី១៣' },
    material: { en: 'Bronze', km: 'សំរឹទ្ធ' },
    originLabel: { en: 'Cambodia (Bayon Style)', km: 'កម្ពុជា (រចនាបថបាយ័ន)' },
    holdingInstitution: {
      en: 'Walters Art Museum (Accession 54.2726 · Public Domain)',
      km: 'សារមន្ទីរសិល្បៈ Walters (54.2726 · កម្មសិទ្ធិសាធារណៈ)',
    },
    summary: {
      en: 'Radiating bronze image of the compassionate Bodhisattva Avalokiteshvara (Lokeshvara) with eight arms and a miniature Amitabha Buddha nestled in his braided chignon—the supreme protective deity of Jayavarman VII’s reign.',
      km: 'បដិមាសំរឹទ្ធព្រះពោធិសត្វលោកេស្វរៈព្រះហស្តប្រាំបី មានព្រះពុទ្ធអមិតាភៈលើផ្នួងសក់ ដែលជាទេពនៃមេត្តាករុណាសម័យបាយ័ន។',
    },
    culturalSignificance: {
      en: 'Directly parallels the monumental stone Avalokiteshvara bas-reliefs carved along the outer walls of Banteay Chhmar.',
      km: 'មានលក្ខណៈដូចគ្នានឹងចម្លាក់លោកេស្វរៈដ៏ធំនៅកំពែងប្រាសាទបន្ទាយឆ្មារ។',
    },
    mediaKey: 'eight-armed-avalokiteshvara-bayon',
    relatedLandmarkIds: ['banteay-chhmar', 'preah-khan', 'bayon'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cambodian_-_Eight-armed_Avalokiteshvara_-_Walters_542726.jpg',
    license: 'Public Domain',
  },
  {
    id: 'west-mebon-reclining-vishnu',
    title: {
      en: 'Colossal Bronze Reclining Vishnu (West Mebon)',
      km: 'ព្រះវិស្ណុផ្ទំសំរឹទ្ធដ៏ធំ (ប្រាសាទមេបុណ្យខាងលិច)',
    },
    category: 'bronze',
    periodId: 'classical-angkor',
    dateLabel: { en: 'Mid-11th Century CE (Baphuon Style)', km: 'ពាក់កណ្តាលសតវត្សទី១១ (រចនាបថបាពួន)' },
    material: { en: 'Gilded Cast Bronze (originally ~6 meters long)', km: 'សំរឹទ្ធបិទមាស (ប្រវែងដើមប្រហែល ៦ ម៉ែត្រ)' },
    originLabel: { en: 'West Mebon island temple, West Baray, Siem Reap', km: 'ប្រាសាទមេបុណ្យខាងលិច បារាយណ៍ខាងលិច សៀមរាប' },
    holdingInstitution: {
      en: 'National Museum of Cambodia, Phnom Penh',
      km: 'សារមន្ទីរជាតិកម្ពុជា រាជធានីភ្នំពេញ',
    },
    summary: {
      en: 'The largest surviving bronze sculpture ever cast in ancient Southeast Asia, discovered in 1936 buried beneath the West Mebon sanctuary in the center of Angkor’s 8-kilometer West Baray reservoir.',
      km: 'បដិមាសំរឹទ្ធធំជាងគេបំផុតក្នុងប្រវត្តិសាស្ត្រអាស៊ីអាគ្នេយ៍បុរាណ ដែលត្រូវបានរកឃើញក្នុងឆ្នាំ ១៩៣៦ នៅប្រាសាទមេបុណ្យខាងលិច។',
    },
    culturalSignificance: {
      en: 'Depicts Vishnu Anantashayin dreaming the universe into creation atop the cosmic ocean; conserved in collaboration with Musée Guimet and showcased at the National Museum of Cambodia.',
      km: 'បង្ហាញពីសមត្ថភាពស្លសំរឹទ្ធដ៏អស្ចារ្យរបស់ខ្មែរសម័យអង្គរ និងតម្កល់នៅសារមន្ទីរជាតិកម្ពុជា។',
    },
    mediaKey: 'west-mebon-reclining-vishnu',
    relatedLandmarkIds: ['national-museum-of-cambodia', 'baphuon', 'angkor-wat'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kolossalstatue_Vishnu_Anantashayi_croped.jpg',
    license: 'Public Domain',
  },
  {
    id: 'trimurti-angkor-relief',
    title: {
      en: 'Sandstone Trimurti Relief from Angkor',
      km: 'ចម្លាក់ថ្មភក់ព្រះត្រីមូរតិពីតំបន់អង្គរ',
    },
    category: 'carving',
    periodId: 'classical-angkor',
    dateLabel: { en: '11th–12th Century CE (Angkor Period)', km: 'សតវត្សទី១១–១២ (សម័យអង្គរ)' },
    material: { en: 'Sculpted Sandstone', km: 'ថ្មភក់ឆ្លាក់' },
    originLabel: { en: 'Angkor, Siem Reap Province', km: 'តំបន់អង្គរ ខេត្តសៀមរាប' },
    holdingInstitution: {
      en: 'National Museum of Cambodia, Phnom Penh',
      km: 'សារមន្ទីរជាតិកម្ពុជា រាជធានីភ្នំពេញ',
    },
    summary: {
      en: 'Crisp high-relief sandstone stele portraying the Hindu Trimurti—Shiva, Vishnu, and Brahma—standing in harmonious alignment beneath arched foliate niches.',
      km: 'ផ្ទាំងចម្លាក់ថ្មភក់បង្ហាញពីទេពធំទាំងបីក្នុងព្រហ្មញ្ញសាសនាគឺ ព្រះសិវៈ ព្រះវិស្ណុ និងព្រះព្រហ្ម។',
    },
    culturalSignificance: {
      en: 'Illustrates the syncretic religious harmony celebrated across Angkorian sanctuaries.',
      km: 'បង្ហាញពីការគោរពបូជាសាសនាប្រកបដោយសុខដុមរមនាក្នុងសម័យអង្គរ។',
    },
    mediaKey: 'trimurti-angkor-relief',
    relatedLandmarkIds: ['national-museum-of-cambodia', 'angkor-wat', 'kbal-spean'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Trimurti_(from_Angkor,_Siem_Reap).jpg',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'shiva-linga-pedestal',
    title: {
      en: 'Sandstone Shiva Linga & Yoni Pedestal',
      km: 'សិវលិង្គ និងជើងទម្រយោនីថ្មភក់',
    },
    category: 'religious-object',
    periodId: 'early-angkor',
    dateLabel: { en: '9th–11th Century CE', km: 'សតវត្សទី៩–១១' },
    material: { en: 'Polished Sandstone', km: 'ថ្មភក់ខាត់រលោង' },
    originLabel: { en: 'Cambodia', km: 'ប្រទេសកម្ពុជា' },
    holdingInstitution: {
      en: 'National Museum of Cambodia, Phnom Penh',
      km: 'សារមន្ទីរជាតិកម្ពុជា រាជធានីភ្នំពេញ',
    },
    summary: {
      en: 'Classical tripartite Shiva Linga (square Brahma base, octagonal Vishnu shaft, cylindrical Rudra/Shiva crown) resting within a channeled yoni ablution pedestal.',
      km: 'សិវលិង្គមានផ្នែកបី (ព្រហ្ម វិស្ណុ និងសិវៈ) តម្កល់លើជើងទម្រយោនីដែលមានចង្អូរបង្ហូរទឹកមន្ត។',
    },
    culturalSignificance: {
      en: 'The central consecration icon of state mountain temples from Bakong and Koh Ker to Preah Vihear.',
      km: 'ជាវត្ថុស័ក្តិសិទ្ធិស្នូលនៅចំកណ្តាលប្រាសាទភ្នំធំៗដូចជា បាគង កោះកេរ និងព្រះវិហារ។',
    },
    mediaKey: 'shiva-linga-pedestal',
    relatedLandmarkIds: ['national-museum-of-cambodia', 'koh-ker', 'preah-vihear-temple'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shiva_Ling.jpg',
    license: 'CC BY-SA 4.0',
  },
  {
    id: 'standing-bronze-buddha-12c',
    title: {
      en: 'Standing Crowned Bronze Buddha',
      km: 'ព្រះពុទ្ធរូបឈរទ្រង់គ្រឿងសំរឹទ្ធ',
    },
    category: 'bronze',
    periodId: 'classical-angkor',
    dateLabel: { en: 'Early 12th Century CE (Angkor Wat Style)', km: 'ដើមសតវត្សទី១២ (រចនាបថអង្គរវត្ត)' },
    material: { en: 'Cast Bronze', km: 'សំរឹទ្ធ' },
    originLabel: { en: 'Cambodia', km: 'ប្រទេសកម្ពុជា' },
    holdingInstitution: {
      en: 'Walters Art Museum (Accession 54.2724 · Public Domain)',
      km: 'សារមន្ទីរសិល្បៈ Walters (54.2724 · កម្មសិទ្ធិសាធារណៈ)',
    },
    summary: {
      en: 'Slender bronze figure of the standing crowned Buddha wearing a conical diadem, broad jeweled collar, and symmetrical flared monastic robes in the crisp Angkor Wat style.',
      km: 'ព្រះពុទ្ធរូបឈរទ្រង់គ្រឿងមានមកុដរាងកោណ និងសង្ឃាដិរចនាបថអង្គរវត្តដ៏ប្រណីត។',
    },
    culturalSignificance: {
      en: 'Demonstrates the royal iconographic synthesis between regal attire and Buddhist serenity.',
      km: 'បង្ហាញពីសិល្បៈព្រះពុទ្ធទ្រង់គ្រឿងដ៏ពិសេសរបស់ខ្មែរ។',
    },
    mediaKey: 'standing-bronze-buddha-12c',
    relatedLandmarkIds: ['angkor-wat', 'national-museum-of-cambodia'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cambodian_-_Standing_Buddha_-_Walters_542724.jpg',
    license: 'Public Domain',
  },
  {
    id: 'bhaisajyaguru-buddha-of-healing',
    title: {
      en: 'Bhaisajyaguru — The Buddha of Healing',
      km: 'ព្រះភៃសជ្យគុរុ (ព្រះពុទ្ធព្យាបាលជំងឺ)',
    },
    category: 'sculpture',
    periodId: 'bayon-late-angkor',
    dateLabel: { en: 'Late 12th – Early 13th Century CE', km: 'ចុងសតវត្សទី១២ – ដើមសតវត្សទី១៣' },
    material: { en: 'Sandstone', km: 'ថ្មភក់' },
    originLabel: { en: 'Cambodia (Bayon Period)', km: 'កម្ពុជា (សម័យបាយ័ន)' },
    holdingInstitution: {
      en: 'Brooklyn Museum · CC BY-SA 2.5',
      km: 'សារមន្ទីរ Brooklyn · CC BY-SA 2.5',
    },
    summary: {
      en: 'Seated meditative figure holding a small medicine jar in his lap—representing Bhaisajyaguru, the Healing Buddha enshrined across the 102 public hospitals established by King Jayavarman VII.',
      km: 'ព្រះពុទ្ធរូបគង់សមាធិទ្រកុណ្ឌីថ្នាំ តំណាងឱ្យព្រះភៃសជ្យគុរុ ដែលតម្កល់តាមអរោគ្យសាលាទាំង ១០២ នៃរាជ្យព្រះបាទជ័យវរ្ម័នទី៧។',
    },
    culturalSignificance: {
      en: 'Embodies the compassionate public-health ethos inscribed on Bayon-era hospital steles across the Khmer Empire.',
      km: 'ឆ្លុះបញ្ចាំងពីប្រព័ន្ធមន្ទីរពេទ្យសាធារណៈ និងមេត្តាករុណាសម័យបាយ័ន។',
    },
    mediaKey: 'bhaisajyaguru-buddha-of-healing',
    relatedLandmarkIds: ['neak-pean', 'ta-prohm', 'bayon'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:WLA_brooklynmuseum_Bhaisajyaguru_Buddha_of_Healing.jpg',
    license: 'CC BY-SA 2.5',
  },
  {
    id: 'palhal-old-khmer-stele-k449',
    title: {
      en: 'Epigraphic Rubbing of Palhal Stele (K. 449)',
      km: 'ផ្ទាំងផ្តិតសិលាចារឹកប៉ាល់ហាល់ (K. 449)',
    },
    category: 'inscription',
    periodId: 'classical-angkor',
    dateLabel: { en: '11th Century CE (Published 1926, EFEO)', km: 'សតវត្សទី១១ (បោះពុម្ពឆ្នាំ ១៩២៦ ដោយ EFEO)' },
    material: { en: 'Ink estampage from incised sandstone stele', km: 'ផ្ទាំងផ្តិតទឹកខ្មៅពីសិលាចារឹកថ្មភក់' },
    originLabel: { en: 'Northwestern Cambodia (EFEO Corpus)', km: 'ភាគពាយ័ព្យកម្ពុជា (បណ្ណសារ EFEO)' },
    holdingInstitution: {
      en: 'École française d’Extrême-Orient — Inscriptions du Cambodge II (Public Domain)',
      km: 'សាលាបារាំងចុងបូព៌ា (EFEO — កម្មសិទ្ធិសាធារណៈ)',
    },
    summary: {
      en: 'Archival epigraphic rubbing preserving finely engraved Sanskrit and Old Khmer script from the 11th century—the primary written source through which historians reconstruct Khmer royal lineages, land grants, and temple dates.',
      km: 'ផ្ទាំងផ្តិតសិលាចារឹកសំស្ក្រឹត និងខ្មែរបុរាណសតវត្សទី១១ ដែលជាឯកសារប្រវត្តិសាស្ត្រផ្ទាល់សម្រាប់សិក្សាកាលបរិច្ឆេទ និងប្រវត្តិប្រាសាទខ្មែរ។',
    },
    culturalSignificance: {
      en: 'Over 1,200 catalogued "K." inscriptions form the backbone of verified Cambodian historical chronology.',
      km: 'សិលាចារឹកលេខកូដ "K." ជាង ១,២០០ ផ្ទាំងជាមូលដ្ឋានគ្រឹះនៃប្រវត្តិសាស្ត្រកម្ពុជា។',
    },
    mediaKey: 'palhal-old-khmer-stele-k449',
    relatedLandmarkIds: ['national-museum-of-cambodia', 'preah-vihear-temple', 'sambor-prei-kuk'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Inscriptions_du_Cambodge_II_(1926)_pl._LXVI_-_K._449_Palhal_A.jpg',
    license: 'Public Domain',
  },
];
