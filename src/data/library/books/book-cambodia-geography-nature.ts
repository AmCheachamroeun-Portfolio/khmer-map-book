import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_CAMBODIA_GEOGRAPHY_NATURE: DigitalBook = {
  id: 'book-cambodia-geography-nature',
  bookNumber: 'Geography & Peoples',
  collectionId: 'geography-nature',
  depthLevel: 'deep-exploration',
  title: {
    en: 'Cambodia’s Physical Geography, Rivers, Wildlife & Diverse Communities',
    km: 'ភូមិសាស្ត្រធម្មជាតិ ទន្លេ សត្វព្រៃ និងសហគមន៍ចម្រុះនៃកម្ពុជា',
  },
  subtitle: {
    en: 'The Mekong–Tonle Sap flood pulse, Cardamom and Dângrêk ranges, coastal islands, IUCN biodiversity, and Cambodia’s indigenous and ethnic communities',
    km: 'ជីពចរទឹកទន្លេមេគង្គ-ទន្លេសាប ជួរភ្នំក្រវាញនិងដងរែក កោះឆ្នេរសមុទ្រ ជីវៈចម្រុះ IUCN និងជនជាតិដើមភាគតិច និងសហគមន៍ចម្រុះ',
  },
  introduction: {
    en: 'Shaped like a natural amphitheater opening southward toward the Mekong Delta and Gulf of Thailand, Cambodia’s 181,035 square kilometers unite one of Earth’s rarest hydrological wonders—the seasonal flow reversal of the Tonle Sap—with ancient sandstone escarpments, dense rainforests in the Cardamom Mountains, Irrawaddy dolphin pools along the upper Mekong, coral-ringed southern islands, and diverse highland and lowland cultural communities.',
    km: 'មានផ្ទៃដី ១៨១.០៣៥ គីឡូម៉ែត្រការ៉េ ប្រទេសកម្ពុជាមានរាងដូចបាតខ្ទះដែលបើកឆ្ពោះទៅភាគខាងត្បូង ដោយប្រមូលផ្តុំនូវអច្ឆរិយភាពជលសាស្ត្រដ៏កម្របំផុតលើផែនដី គឺការហូរបញ្ច្រាសទិសតាមរដូវនៃទន្លេសាប រួមជាមួយជួរភ្នំក្រវាញ ជួរភ្នំដងរែក អន្លង់ផ្សោតទន្លេមេគង្គ កោះសមុទ្រភាគខាងត្បូង និងសហគមន៍ជនជាតិដើមភាគតិច និងជនជាតិចម្រុះដ៏សម្បូរបែប។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'tonle-sap' },
  coverAccent: '#1c5b4c',
  periodIds: ['modern-cambodia'],
  relatedProvinceIds: ['siem-reap', 'kampong-chhnang', 'kampong-speu', 'koh-kong', 'kratie', 'mondulkiri', 'ratanakiri', 'preah-sihanouk'],
  relatedLandmarkIds: ['tonle-sap', 'phnom-aural', 'kampi-mekong-dolphins', 'koh-rong', 'bou-sra-waterfall'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['mrc-mekong', 'odc-cambodia', 'moe-cambodia', 'iucn-redlist', 'fao-cambodia', 'nis-cips-2024'],
  chapters: [
    {
      id: 'mekong-tonle-sap-and-mountains',
      number: 1,
      title: {
        en: 'The Beating Heart: Mekong–Tonle Sap Hydrology, Mountains & Protected Areas',
        km: 'បេះដូងធម្មជាតិ៖ ប្រព័ន្ធមេគង្គ-ទន្លេសាប ជួរភ្នំ និងតំបន់ការពារធម្មជាតិ',
      },
      subtitle: {
        en: 'Seasonal flow reversal, Phnom Aural (1,813 m), the Cardamoms, Ramsar wetlands, and IUCN-listed wildlife',
        km: 'ការហូរបញ្ច្រាសទិសតាមរដូវ ភ្នំឱរ៉ាល់ (១.៨១៣ ម៉ែត្រ) ជួរភ្នំក្រវាញ តំបន់ដីសើមរ៉ាមសារ និងសត្វព្រៃ IUCN',
      },
      quickOverview: {
        en: 'Every monsoon, rising Mekong floodwaters force the 120 km Tonle Sap River to reverse direction, expanding Tonle Sap Lake roughly fivefold from ~2,500 km² to ~13,000–16,000 km²—sustaining one of the world’s most productive inland fisheries alongside mountain sanctuaries from Phnom Aural to the Eastern Plains.',
        km: 'រៀងរាល់រដូវវស្សា ទឹកជំនន់ទន្លេមេគង្គរុញទឹកទន្លេសាបប្រវែង ១២០ គីឡូម៉ែត្រឱ្យហូរបញ្ច្រាសចូលបឹងទន្លេសាប ធ្វើឱ្យបឹងពង្រីកផ្ទៃដីប្រមាណ ៥ ដងពី ~២.៥០០ ដល់ ~១៣.០០០–១៦.០០០ គីឡូម៉ែត្រការ៉េ ទ្រទ្រង់ជលផលទឹកសាបដ៏សម្បូរបែបបំផុតលើពិភពលោក។',
      },
      mapFocus: {
        label: { en: 'Tonle Sap Biosphere Reserve', km: 'តំបន់ជីវមណ្ឌលបឹងទន្លេសាប' },
        coordinates: [104.05, 12.88],
        zoom: 8.2,
        provinceId: 'kampong-chhnang',
        landmarkId: 'tonle-sap',
      },
      sourceIds: ['mrc-mekong', 'moe-cambodia', 'iucn-redlist', 'odc-cambodia'],
      relatedFigureIds: [],
      relatedInscriptionIds: [],
      relatedEventIds: [],
      sections: [
        {
          id: 'hydrology-and-ecosystems',
          heading: {
            en: 'Hydrology, Mountain Ranges, and Conservation Stewardship',
            km: 'ជលសាស្ត្រ ជួរភ្នំ និងការអភិរក្សធម្មជាតិ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['mrc-mekong', 'moe-cambodia', 'iucn-redlist'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['tonle-sap', 'phnom-aural', 'kampi-mekong-dolphins', 'koh-rong'],
          relatedProvinceIds: ['kampong-speu', 'koh-kong', 'kratie', 'stung-treng', 'preah-sihanouk'],
          paragraphs: [
            {
              en: 'Entering Cambodia from Laos over the dramatic rapids of Stung Treng, the Mekong River—joined by the Sekong, Sesan, and Srepok (3S) tributaries—flows roughly 486 kilometers across Cambodia before dividing at the Chaktomuk four-river junction in Phnom Penh. During the southwest monsoon (May–October), Mekong water levels surge so high at Chaktomuk that the Tonle Sap River reverses course, pumping nutrient-rich floodwater northwestward into Tonle Sap Lake. The lake expands from roughly 2,500 km² (1–2 m deep) in the dry season to 13,000–16,000 km² (8–10 m deep) at peak flood, inundating flooded forests where hundreds of fish species spawn. In November, celebrated during Bon Om Touk (Water Festival), the river reverses again to drain back toward the sea.',
              km: 'ហូរចូលកម្ពុជាពីឡាវតាមខេត្តស្ទឹងត្រែង និងរួមបញ្ចូលទន្លេសេកុង សេសាន និងស្រែពក (3S) ទន្លេមេគង្គហូរកាត់កម្ពុជាប្រមាណ ៤៨៦ គីឡូម៉ែត្រមុនបំបែកនៅចតុមុខភ្នំពេញ។ នារដូវវស្សា ទឹកទន្លេមេគង្គឡើងខ្ពស់រុញទឹកទន្លេសាបឱ្យហូរបញ្ច្រាសចូលបឹងទន្លេសាប បង្កើនផ្ទៃបឹងពីប្រមាណ ២.៥០០ គ.ម.² ទៅ ១៣.០០០–១៦.០០០ គ.ម.² លិចព្រៃលិចទឹកដែលជាជម្រកត្រីពងកូនដ៏សំខាន់។ នៅខែវិច្ឆិកា នាពិធីបុណ្យអុំទូក ទឹកហូរត្រឡប់មកសមុទ្រវិញ។',
            },
            {
              en: 'Rimming this central alluvial basin stand Cambodia’s highland ecosystems: the Cardamom and Dâmrei (Elephant) Mountains in the southwest—crowned by Phnom Aural at 1,813 meters (Cambodia’s highest peak) and sheltering mainland Southeast Asia’s largest remaining block of evergreen rainforest—the sandstone cliffs of the Dângrêk Range in the north, and the rolling basaltic highlands of Mondulkiri and Ratanakiri in the northeast. Along the 443-kilometer Gulf of Thailand coast lie mangrove estuaries (Peam Krasaop) and over 60 islands including Koh Rong and Koh Rong Sanloem. Across these protected landscapes survive globally imperiled species documented by IUCN—including the critically endangered Giant Ibis (Cambodia’s national bird), Mekong Irrawaddy dolphin, Siamese crocodile, Royal Turtle (Batagur affinis), and Asian elephant—whose precise nesting sites are responsibly withheld in conservation databases.',
              km: 'ព័ទ្ធជុំវិញវាលទំនាបកណ្តាលគឺប្រព័ន្ធអេកូឡូស៊ីភ្នំ៖ ជួរភ្នំក្រវាញ និងភ្នំដំរីនៅភាគនិរតី (មានកំពូលភ្នំឱរ៉ាល់កម្ពស់ ១.៨១៣ ម៉ែត្រខ្ពស់ជាងគេនៅកម្ពុជា និងព្រៃស្រោងដ៏ធំ) ជួរភ្នំដងរែកនៅភាគខាងជើង និងខ្ពង់រាបមណ្ឌលគិរី-រតនគិរីនៅភាគឦសាន ព្រមទាំងឆ្នេរសមុទ្រប្រវែង ៤៤៣ គីឡូម៉ែត្រ និងកោះជាង ៦០ ដូចជាកោះរ៉ុង។ តំបន់ការពារទាំងនេះជាជម្រកសត្វព្រៃជិតផុតពូជ IUCN ដូចជា ត្រយងយក្ស (សត្វស្លាបតំណាងជាតិ) ផ្សោតទន្លេមេគង្គ ក្រពើភ្នំ អណ្តើកហ្លួង និងដំរីអាស៊ី។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Tonle Sap Lake’s seasonal reversal expands its area ~5× each monsoon, making it a UNESCO Biosphere Reserve and vital food source.',
          km: 'បឹងទន្លេសាបពង្រីកផ្ទៃដីប្រមាណ ៥ ដងរៀងរាល់រដូវវស្សា និងជាតំបន់បម្រុងជីវមណ្ឌល UNESCO។',
        },
      ],
    },
    {
      id: 'indigenous-and-diverse-communities',
      number: 2,
      title: {
        en: 'Cambodia’s Diverse Indigenous and Ethnic Communities',
        km: 'ជនជាតិដើមភាគតិច និងសហគមន៍ជនជាតិចម្រុះនៅកម្ពុជា',
      },
      subtitle: {
        en: 'Bunong, Tampuan, Jarai, Kreung, Kouy, Brao, and Cham communities—languages, livelihoods, and cultural heritage',
        km: 'ជនជាតិព្នង (ប៊ូណុង) ទំពួន ចារ៉ាយ គ្រឹង កួយ ព្រៅ និងសហគមន៍ចាម—ភាសា ជីវភាព និងមរតកវប្បធម៌',
      },
      quickOverview: {
        en: 'While ethnic Khmer constitute the vast majority of Cambodia’s population, roughly 24 recognized indigenous highland peoples (~1.1–2% of the population, over 170,000 people) alongside historic Cham, Chinese-Cambodian, and Lao-speaking communities deeply enrich Cambodia’s linguistic and cultural tapestry.',
        km: 'ក្រៅពីជនជាតិខ្មែរភាគច្រើន កម្ពុជាមានជនជាតិដើមភាគតិចប្រមាណ ២៤ ក្រុម (ប្រមាណ ១,១–២% ឬជាង ១៧០.០០០ នាក់) រួមជាមួយសហគមន៍ចាម ចិន-ខ្មែរ និងឡាវ ដែលបង្កើនភាពសម្បូរបែបផ្នែកភាសា និងវប្បធម៌ជាតិ។',
      },
      mapFocus: {
        label: { en: 'Northeastern Highlands (Mondulkiri & Ratanakiri)', km: 'ខ្ពង់រាបភាគឦសាន (មណ្ឌលគិរី និងរតនគិរី)' },
        coordinates: [107.18, 13.15],
        zoom: 7.8,
        provinceId: 'mondulkiri',
      },
      sourceIds: ['odc-cambodia', 'nis-census-2019', 'worldbank-cambodia'],
      relatedFigureIds: [],
      relatedInscriptionIds: [],
      relatedEventIds: [],
      sections: [
        {
          id: 'communities-overview',
          heading: {
            en: 'Highland Indigenous Peoples and Riverine Cultural Diversity',
            km: 'ជនជាតិដើមភាគតិចតំបន់ខ្ពង់រាប និងភាពចម្រុះវប្បធម៌តាមដងទន្លេ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['odc-cambodia', 'nis-census-2019'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['yeak-laom-lake', 'bou-sra-waterfall'],
          relatedProvinceIds: ['mondulkiri', 'ratanakiri', 'preah-vihear', 'stung-treng', 'kampong-cham', 'tboung-khmum'],
          paragraphs: [
            {
              en: 'According to Open Development Cambodia and national demographic reports (Ministry of Planning / Ministry of Rural Development), Cambodia’s indigenous peoples—historically grouped as Khmer Loeu ("Upland Khmer")—number over 170,000 across approximately 24 distinct linguistic communities concentrated largely in Ratanakiri, Mondulkiri, Stung Treng, Kratie, Preah Vihear, and Kampong Thom. The six largest indigenous groups account for over 85% of this population: the Bunong (Pnong, primarily Mondulkiri, renowned for gong music, sacred forests, and traditional ethical elephant stewardship), the Tampuan (Ratanakiri, custodians of Yeak Laom Lake), the Jarai (Ratanakiri/Mondulkiri, uniquely speaking an Austronesian Chamic language rather than Austroasiatic Mon-Khmer), the Kreung (Ratanakiri/Stung Treng), the Kouy (northern plains of Preah Vihear and Kampong Thom, historically celebrated for traditional iron smelting and bamboo crafts), and the Brao (northern Ratanakiri and Stung Treng).',
              km: 'យោងតាមអង្គការទិន្នន័យអំពីការអភិវឌ្ឍ (ODC) និងរបាយការណ៍ប្រជាសាស្ត្រជាតិ ជនជាតិដើមភាគតិចនៅកម្ពុជាមានចំនួនជាង ១៧០.០០០ នាក់ ចែកជាប្រមាណ ២៤ ក្រុមភាសា រស់នៅភាគច្រើននៅរតនគិរី មណ្ឌលគិរី ស្ទឹងត្រែង ក្រចេះ ព្រះវិហារ និងកំពង់ធំ។ ក្រុមធំៗទាំងប្រាំមួយរួមមាន៖ ជនជាតិព្នង (មណ្ឌលគិរី ល្បីខាងភ្លេងគង ព្រៃសក្ការៈ និងការថែរក្សាដំរី) ទំពួន (រតនគិរី អ្នកថែរក្សាបឹងយក្សឡោម) ចារ៉ាយ (និយាយអម្បូរភាសាអូស្ត្រូណេស៊ី) គ្រឹង កួយ (ព្រះវិហារ-កំពង់ធំ ល្បីប្រវត្តិស្លដែកបុរាណ) និងព្រៅ។',
            },
            {
              en: 'Equally integral to Cambodian history are the Cham—Austronesian-speaking Muslim communities settled primarily along the Mekong and Tonle Sap riverbanks in Kampong Cham, Tboung Khmum, Kampong Chhnang, Kampot, and Phnom Penh since post-Angkor migrations—known for riverine fishing, intricate weaving, and vibrant mosque communities (including distinct Sunni and Imam San traditions). Cambodia’s 2001 Land Law formally recognizes Indigenous Communal Land Titles, and bilingual mother-tongue education programs have expanded across northeastern provinces to help safeguard endangered languages and ancestral ecological knowledge.',
              km: 'ចំណែកសំខាន់ដូចគ្នានៃសង្គមកម្ពុជាគឺសហគមន៍ចាមឥស្លាម ដែលរស់នៅតាមដងទន្លេមេគង្គ និងទន្លេសាបក្នុងខេត្តកំពង់ចាម ត្បូងឃ្មុំ កំពង់ឆ្នាំង កំពត និងភ្នំពេញ តាំងពីសម័យក្រោយអង្គរ ដោយមានជំនាញនេសាទ និងតម្បាញដ៏ល្បីល្បាញ។ ច្បាប់ភូមិបាលឆ្នាំ ២០០១ របស់កម្ពុជាទទួលស្គាល់ប័ណ្ណកម្មសិទ្ធិដីធ្លីសមូហភាពជនជាតិដើមភាគតិច ហើយកម្មវិធីអប់រំពហុភាសាត្រូវបានពង្រីកដើម្បីអភិរក្សភាសា និងចំណេះដឹងប្រពៃណី។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Six largest indigenous communities—Bunong, Tampuan, Jarai, Kreung, Kouy, and Brao—represent over 85% of Cambodia’s 170,000+ indigenous citizens.',
          km: 'ជនជាតិព្នង ទំពួន ចារ៉ាយ គ្រឹង កួយ និងព្រៅ មានចំនួនជាង ៨៥% នៃជនជាតិដើមភាគតិចជាង ១៧០.០០០ នាក់នៅកម្ពុជា។',
        },
      ],
    },
  ],
};
