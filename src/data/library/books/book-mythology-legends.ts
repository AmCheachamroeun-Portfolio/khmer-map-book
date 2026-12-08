import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_MYTHOLOGY_LEGENDS: DigitalBook = {
  id: 'book-mythology-legends',
  bookNumber: 'Folklore & Tradition',
  collectionId: 'mythology-traditions',
  depthLevel: 'full-article',
  title: {
    en: 'Cambodian Mythology, Naga Traditions & Geographic Legends',
    km: 'ទេវកថា ប្រពៃណីនាគ និងរឿងព្រេងភូមិសាស្ត្រខ្មែរ',
  },
  subtitle: {
    en: 'Preah Thong and Neang Neak, the Reamker, Preah Ko and Preah Keo, and traditional origin stories of mountains and lakes',
    km: 'ព្រះថោង និងនាងនាគ រឿងរាមកេរ្តិ៍ ព្រះគោព្រះកែវ និងរឿងព្រេងនិទានអំពីភ្នំ និងបឹងនៅកម្ពុជា',
  },
  introduction: {
    en: 'Across Cambodia, sacred myths, Buddhist parables, and local folklore intertwine with rivers, volcanic lakes, hills, and temple lintels. In this collection, every narrative is clearly identified as traditional legend, folklore, or religious belief—distinct from documented historical evidence—so readers can appreciate the symbolic richness of Cambodian storytelling with full historical clarity.',
    km: 'ពាសពេញប្រទេសកម្ពុជា ទេវកថា គម្ពីរពុទ្ធសាសនា និងរឿងព្រេងប្រជាប្រិយបានផ្សារភ្ជាប់យ៉ាងជិតស្និទ្ធទៅនឹងទន្លេ បឹង ភ្នំ និងក្បាច់ចម្លាក់ប្រាសាទ។ នៅក្នុងសៀវភៅនេះ រឿងនិទាននីមួយៗត្រូវបានបញ្ជាក់យ៉ាងច្បាស់ថាជារឿងព្រេងប្រពៃណី ឬជំនឿសាសនា ដាច់ដោយឡែកពីភស្តុតាងប្រវត្តិសាស្ត្រ ដើម្បីឱ្យអ្នកអានអាចស្វែងយល់ពីតម្លៃនិមិត្តសញ្ញាវប្បធម៌ខ្មែរដោយមានភាពច្បាស់លាស់។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'yeak-laom-lake' },
  coverAccent: '#5b3c6b',
  periodIds: ['prehistoric-funan', 'classical-angkor', 'post-angkor'],
  relatedProvinceIds: ['takeo', 'ratanakiri', 'kampong-chhnang', 'phnom-penh', 'siem-reap'],
  relatedLandmarkIds: ['yeak-laom-lake', 'wat-phnom', 'angkor-wat'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['yosothor', 'cks-khmer-studies', 'unesco-ich-kh', 'efeo-khmer-history'],
  chapters: [
    {
      id: 'naga-preah-thong-neang-neak',
      number: 1,
      title: {
        en: 'Preah Thong, Neang Neak, and the Sacred Naga in Khmer Culture',
        km: 'ព្រះថោង នាងនាគ និងនិមិត្តសញ្ញានាគពិសិដ្ឋក្នុងវប្បធម៌ខ្មែរ',
      },
      subtitle: {
        en: 'Cambodia’s foundational legend, traditional wedding rituals, and the seven-headed serpent bridge',
        km: 'រឿងព្រេងកកើតនគរគោកធ្លក ពិធីមង្គលការប្រពៃណី និងស្ពាននាគក្បាលប្រាំពីរ',
      },
      quickOverview: {
        en: 'In Cambodian traditional legend, the union of Prince Preah Thong and the Naga princess Neang Neak (echoing the Kaundinya–Soma inscription motif) birthed the kingdom of Kok Thlok—a narrative still reenacted in modern Khmer weddings.',
        km: 'ក្នុងរឿងព្រេងប្រពៃណីខ្មែរ អាពាហ៍ពិពាហ៍រវាងព្រះថោង និងនាងនាគបានបង្កើតនគរគោកធ្លក ដែលនៅតែត្រូវបានប្រារព្ធឡើងវិញក្នុងពិធីមង្គលការខ្មែរសម័យបច្ចុប្បន្ន។',
      },
      sourceIds: ['yosothor', 'efeo-khmer-history'],
      relatedFigureIds: ['kaundinya-soma'],
      relatedInscriptionIds: [],
      relatedEventIds: [],
      sections: [
        {
          id: 'preah-thong-neang-neak-story',
          heading: {
            en: 'From Kok Thlok to the Modern Wedding Ceremony',
            km: 'ពីនគរគោកធ្លក ដល់ពិធីមង្គលការខ្មែរសម័យទំនើប',
          },
          evidenceLevel: 'traditional-legend',
          uncertaintyNote: {
            en: 'Traditional legend and cultural charter myth—not a literal historical biography. Historians study it alongside 3rd-century Chinese accounts of Huntian/Liu-ye and Sanskrit inscriptions of Kaundinya/Soma as a window into early Khmer views of sovereignty and water.',
            km: 'នេះជារឿងព្រេងប្រពៃណី និងនិទានវប្បធម៌ មិនមែនជាប្រវត្តិសាស្ត្រពិតប្រាកដទេ។ អ្នកប្រវត្តិសាស្ត្រសិក្សារឿងនេះដើម្បីស្វែងយល់ពីទស្សនៈខ្មែរបុរាណអំពីទឹកដី និងអធិបតេយ្យភាព។',
          },
          sourceIds: ['yosothor', 'efeo-khmer-history'],
          glossaryTermIds: ['naga-balustrade'],
          relatedLandmarkIds: ['angkor-wat', 'bayon'],
          relatedProvinceIds: ['takeo', 'siem-reap'],
          paragraphs: [
            {
              en: 'According to Cambodia’s most cherished origin legend, an exiled prince named Preah Thong journeyed across the sea to an island crowned by a single great thlok tree (Kok Thlok). One moonlit evening, he encountered Neang Neak, daughter of the Naga King who ruled the waters beneath the earth. After winning her hand, Preah Thong held onto the hem of her garment (sbai) as she guided him down to the underwater Naga kingdom to seek her father’s blessing. Pleased by the union, the Naga King drank up the surrounding sea to reveal fertile land—establishing the realm of Kambuja.',
              km: 'យោងតាមរឿងព្រេងកកើតនគរដ៏ល្បីល្បាញបំផុតរបស់ខ្មែរ ព្រះអង្គម្ចាស់ព្រះថោងបានធ្វើដំណើរតាមសមុទ្រមកដល់កោះគោកធ្លក។ នារាត្រីពេញបូណ៌មីមួយ ព្រះអង្គបានជួបនាងនាគ ជាបុត្រីស្តេចភុជង្គនាគម្ចាស់ទឹកដី។ ពេលរៀបអភិសេក ព្រះថោងបានតោងស្បៃនាងនាគចុះទៅនគរនាគ ហើយស្តេចនាគបានបឺតទឹកសមុទ្របង្កើតជាទឹកដីមានជីជាតិប្រទានជាចំណងដៃ។',
            },
            {
              en: 'This legend remains woven into daily Cambodian life. During a traditional Khmer wedding, the ritual of "Preah Thong Taong Sbai Neang Neak" has the groom hold the bride’s golden shoulder scarf as she leads him into the bridal chamber, symbolizing respect for the wife’s family lineage. Across architecture, seven- or nine-headed stone nagas guard temple causeways (Angkor Wat, Angkor Thom, Preah Vihear) and curve along modern Buddhist pagoda roof ridges (chofa), honoring the serpent as guardian of monsoon rain, fertility, and the cosmic bridge between earth and heaven.',
              km: 'រឿងព្រេងនេះនៅតែរស់រវើកក្នុងជីវភាពខ្មែរសព្វថ្ងៃ។ ក្នុងពិធីមង្គលការប្រពៃណី ពិធី «ព្រះថោងតោងស្បៃនាងនាគ» បង្ហាញពីកូនកំលោះកាន់ជាយស្បៃកូនក្រមុំដើរចូលបន្ទប់ ដែលជានិមិត្តរូបនៃការគោរពខ្សែស្រឡាយខាងស្ត្រី។ ក្នុងស្ថាបត្យកម្ម នាគក្បាលប្រាំពីរឈរយាមតាមស្ពានហាលប្រាសាទ និងដំបូលវិហារវត្ត ជានិមិត្តរូបនៃទឹកភ្លៀង ភាពសម្បូរសប្បាយ និងស្ពានតភ្ជាប់ឋានមនុស្សនិងទេវតា។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Preah Thong and Neang Neak is a foundational traditional legend still enacted in Khmer weddings today.',
          km: 'រឿងព្រះថោងនាងនាគជារឿងព្រេងប្រពៃណីដែលនៅតែត្រូវបានប្រារព្ធក្នុងពិធីមង្គលការខ្មែរសព្វថ្ងៃ។',
        },
      ],
    },
    {
      id: 'folk-and-geographic-legends',
      number: 2,
      title: {
        en: 'Geographic Folklore: Wat Phnom, Preah Ko–Preah Keo, and Yeak Laom',
        km: 'រឿងព្រេងភូមិសាស្ត្រ៖ វត្តភ្នំ ព្រះគោព្រះកែវ និងបឹងយក្សឡោម',
      },
      subtitle: {
        en: 'How Cambodian storytelling gives moral and spiritual voice to rivers, hills, and historical memory',
        km: 'របៀបដែលរឿងព្រេងខ្មែរផ្តល់អត្ថន័យសីលធម៌ និងស្មារតីដល់ទន្លេ ភ្នំ និងការចងចាំប្រវត្តិសាស្ត្រ',
      },
      quickOverview: {
        en: 'Cambodian geographic legends link places to living memory: Lady Penh discovering four Buddha statues in a drifting koki tree (Wat Phnom, 1372 CE legend), the protective siblings Preah Ko and Preah Keo expressing grief over the 1594 fall of Longvek, and Tampuan highland lore explaining volcanic Yeak Laom Lake.',
        km: 'រឿងព្រេងភូមិសាស្ត្រខ្មែរផ្សារភ្ជាប់ទីកន្លែងទៅនឹងការចងចាំ៖ ដូនពេញរកឃើញព្រះពុទ្ធបដិមាបួនអង្គក្នុងដើមគគីរ (វត្តភ្នំ) រឿងព្រះគោព្រះកែវដែលឆ្លុះបញ្ចាំងពីការបែកបន្ទាយលង្វែកឆ្នាំ ១៥៩៤ និងរឿងព្រេងជនជាតិទំពួនអំពីបឹងយក្សឡោម។',
      },
      sourceIds: ['yosothor', 'cks-khmer-studies'],
      relatedFigureIds: [],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1594-fall-of-longvek'],
      sections: [
        {
          id: 'place-legends',
          heading: {
            en: 'Stories Written Across the Cambodian Landscape',
            km: 'រឿងនិទានដែលចារឹកលើផ្ទៃដីកម្ពុជា',
          },
          evidenceLevel: 'traditional-legend',
          sourceIds: ['yosothor', 'cks-khmer-studies'],
          glossaryTermIds: [],
          relatedLandmarkIds: ['wat-phnom', 'yeak-laom-lake'],
          relatedProvinceIds: ['phnom-penh', 'ratanakiri', 'kampong-chhnang'],
          paragraphs: [
            {
              en: 'Traditional Khmer folklore turns Cambodia’s geography into an open storybook. In Phnom Penh, legend tells how a wealthy widow named Daun Penh retrieved a floating koki tree from the flooded Mekong in 1372, discovering four bronze Buddha statues and a stone deity hidden inside its hollow trunk; she raised a hill (phnom) to enshrine them, giving Cambodia’s capital its name: Phnom Penh ("Penh’s Hill"). In Kampong Chhnang, the silhouetted ridgeline of Phnom Neang Kangrey recalls the folktale of faithful devotion from the legend of Puthisen and Neang Kangrey.',
              km: 'រឿងព្រេងប្រជាប្រិយខ្មែរប្រែក្លាយភូមិសាស្ត្រកម្ពុជាឱ្យទៅជាសៀវភៅរឿងដ៏រស់រវើក។ នៅភ្នំពេញ រឿងព្រេងនិទានពីដូនពេញដែលស្រង់ដើមគគីរអណ្តែតទឹកទន្លេមេគង្គ រកឃើញព្រះពុទ្ធបដិមាសំរឹទ្ធិបួនអង្គ និងរូបថ្មមួយអង្គ រួចពូនភ្នំតម្កល់សក្ការៈដែលក្លាយជាឈ្មោះ «ភ្នំពេញ»។ នៅខេត្តកំពង់ឆ្នាំង ជួរភ្នំនាងកង្រីរំឭកដល់រឿងព្រេងពុទ្ធិសែន-នាងកង្រី។',
            },
            {
              en: 'Other legends encode collective historical trauma and indigenous cosmology. The widely known tale of Preah Ko (the Sacred Bull) and Preah Keo (his human brother)—said to hold Cambodia’s sacred scriptures and treasures inside Preah Ko’s belly until captured during the fall of Longvek—is understood by scholars as a poetic folk allegory mourning the documented 1594 sack of Longvek and the loss of royal archives. Meanwhile, in Ratanakiri’s northeastern highlands, indigenous Tampuan oral tradition narrates how a giant chieftain’s daughter fled with her lover, leaving behind the circular crater of Yeak Laom—geologically a ~700,000-year-old volcanic maar lake—revered today as a sacred community-protected sanctuary.',
              km: 'រឿងព្រេងផ្សេងទៀតបង្កប់ការចងចាំប្រវត្តិសាស្ត្រ និងទស្សនៈជនជាតិដើមភាគតិច។ រឿង «ព្រះគោព្រះកែវ» ដែលនិយាយថាគម្ពីរ និងទ្រព្យសម្បត្តិជាតិត្រូវបានរក្សាទុកក្នុងពោះព្រះគោមុនពេលបាត់បង់នៅលង្វែក ត្រូវបានអ្នកសិក្សាមើលឃើញថាជានិមិត្តរូបនៃការសោកស្តាយចំពោះការបែកបន្ទាយលង្វែកឆ្នាំ ១៥៩៤។ រីឯនៅខេត្តរតនគិរី ជនជាតិដើមភាគតិចទំពួនមានរឿងព្រេងនិទានអំពីបឹងយក្សឡោម ដែលតាមភូគព្ភសាស្ត្រគឺជាបឹងមាត់ភ្នំភ្លើងអាយុកាលប្រមាណ ៧០០.០០០ ឆ្នាំ និងត្រូវបានសហគមន៍អភិរក្សយ៉ាងយកចិត្តទុកដាក់។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Preah Ko and Preah Keo is a folk allegory encoding Cambodian memory of the 1594 fall of Longvek.',
          km: 'រឿងព្រះគោព្រះកែវជារឿងព្រេងប្រជាប្រិយដែលឆ្លុះបញ្ចាំងការចងចាំអំពីការបែកបន្ទាយលង្វែកឆ្នាំ ១៥៩៤។',
        },
      ],
    },
  ],
};
