import type { DigitalBook } from '@/schemas/library.schema';

export const BOOK_KHMER_EMPIRE: DigitalBook = {
  id: 'book-khmer-empire',
  bookNumber: 'Book IV',
  collectionId: 'khmer-empire',
  depthLevel: 'deep-exploration',
  title: {
    en: 'The Khmer Empire: Angkor at the Zenith of Southeast Asia',
    km: 'អាណាចក្រខ្មែរ៖ សម័យអង្គរដ៏រុងរឿងបំផុតនៃអាស៊ីអាគ្នេយ៍',
  },
  subtitle: {
    en: 'From 802 CE on Phnom Kulen to the hydraulic megacity of Yasodharapura, Jayavarman VII, and the multi-causal transformation of classical Angkor (802 – c. 1431 CE)',
    km: 'ពីឆ្នាំ ៨០២ លើភ្នំគូលែន ដល់ទីក្រុងធារាសាស្ត្រយសោធរបុរៈ ព្រះបាទជ័យវរ្ម័នទី៧ និងការផ្លាស់ប្តូរចម្រុះកត្តានៃសម័យអង្គរ (គ.ស. ៨០២ – ប្រហែល ១៤៣១)',
  },
  introduction: {
    en: 'For more than six centuries, the Khmer Empire centered on Angkor stood as the preeminent political, architectural, and hydraulic civilization of mainland Southeast Asia. Spanning roughly 1,000 square kilometers of interconnected reservoirs, canals, roads, rice fields, and stone sanctuaries, Greater Angkor was the most extensive low-density urban complex of the pre-industrial world. Drawing upon stone inscriptions, airborne LiDAR surveys, and multidisciplinary environmental research, this book traces the empire’s rise from Phnom Kulen through Roluos, Yasodharapura, Koh Ker, Angkor Wat, and Angkor Thom, and examines the complex climatic, economic, and political factors behind Angkor’s gradual transformation after the 14th century.',
    km: 'អស់រយៈពេលជាងប្រាំមួយសតវត្ស អាណាចក្រខ្មែរដែលមានមជ្ឈមណ្ឌលនៅតំបន់អង្គរ បានឈរជាអរិយធម៌ដ៏អស្ចារ្យបំផុតផ្នែកនយោបាយ ស្ថាបត្យកម្ម និងធារាសាស្ត្រនៅអាស៊ីអាគ្នេយ៍ដីគោក។ ដោយលាតសន្ធឹងលើផ្ទៃដីប្រមាណ ១.០០០ គីឡូម៉ែត្រការ៉េនៃបារាយណ៍ ព្រែកជីក ផ្លូវថ្នល់ វាលស្រែ និងប្រាសាទថ្ម អង្គរគឺជាទីក្រុងរាយប៉ាយដ៏ធំជាងគេបំផុតក្នុងពិភពលោកមុនសម័យឧស្សាហកម្ម។ ដោយផ្អែកលើសិលាចារឹក ការស្កេន LiDAR ពីលើអាកាស និងការស្រាវជ្រាវបរិស្ថាន សៀវភៅនេះបកស្រាយពីការកកើតអាណាចក្រនៅភ្នំគូលែន រលួស យសោធរបុរៈ កោះកេរ អង្គរវត្ត និងអង្គរធំ ព្រមទាំងពិនិត្យកត្តាអាកាសធាតុ សេដ្ឋកិច្ច និងនយោបាយចម្រុះនៃការផ្លាស់ប្តូរអង្គរក្រោយសតវត្សទី ១៤។',
  },
  coverPhotoEntity: { scope: 'landmarks', entityId: 'bayon' },
  coverAccent: '#2c4a3e',
  periodIds: ['early-angkor', 'classical-angkor', 'bayon-late-angkor'],
  relatedProvinceIds: ['siem-reap', 'preah-vihear', 'banteay-meanchey', 'kampong-thom'],
  relatedLandmarkIds: ['phnom-kulen', 'bakong', 'phnom-bakheng', 'koh-ker', 'angkor-wat', 'bayon', 'ta-prohm', 'preah-khan', 'banteay-srei'],
  translationReviewStatus: 'native-khmer-review-needed',
  lastReviewedAt: '2026-12-08',
  sourceIds: ['unesco-angkor', 'apsara-authority', 'gap-lidar-evans', 'cik-efeo', 'chandler-vickery-history', 'efeo-khmer-history'],
  chapters: [
    {
      id: 'jayavarman-ii-mahendraparvata-roluos',
      number: 1,
      title: {
        en: '802 CE: Jayavarman II, Mahendraparvata, and Hariharalaya',
        km: 'គ.ស. ៨០២៖ ព្រះបាទជ័យវរ្ម័នទី២ មហេន្ទ្របវ៌ត និងហរិហរាល័យ',
      },
      subtitle: {
        en: 'Consecration on Phnom Kulen, the Sdok Kak Thom inscription, and the birth of the temple-mountain at Roluos',
        km: 'ពិធីរាជាភិសេកលើភ្នំគូលែន សិលាចារឹកស្តុកកក់ធំ និងកំណើតប្រាសាទភ្នំនៅក្រុមរលួស',
      },
      quickOverview: {
        en: 'In 802 CE, Jayavarman II performed a royal consecration atop Phnom Kulen (Mahendraparvata) establishing sovereign Khmer kingship, before settling at Hariharalaya (Roluos) where Indravarman I built the first great baray and sandstone temple-mountain, Bakong.',
        km: 'នៅឆ្នាំ ៨០២ ព្រះបាទជ័យវរ្ម័នទី២ បានប្រារព្ធពិធីរាជាភិសេកលើភ្នំគូលែន (មហេន្ទ្របវ៌ត) ប្រកាសឯករាជ្យអាណាចក្រខ្មែរ មុនពេលតាំងរាជធានីនៅហរិហរាល័យ (រលួស) ជាទីដែលព្រះបាទឥន្ទ្រវរ្ម័នទី១ កសាងបារាយណ៍ និងប្រាសាទបាគង។',
      },
      mapFocus: {
        label: { en: 'Phnom Kulen & Roluos (Hariharalaya)', km: 'ភ្នំគូលែន និងរលួស (ហរិហរាល័យ)' },
        coordinates: [104.11, 13.57],
        zoom: 10.5,
        provinceId: 'siem-reap',
        landmarkId: 'phnom-kulen',
      },
      sourceIds: ['gap-lidar-evans', 'cik-efeo', 'unesco-angkor'],
      relatedFigureIds: ['jayavarman-ii', 'indravarman-i'],
      relatedInscriptionIds: ['k-235'],
      relatedEventIds: ['evt-802-mahendraparvata', 'evt-881-bakong'],
      sections: [
        {
          id: 'phnom-kulen-consecration',
          heading: {
            en: 'The Consecration on Mahendraparvata and LiDAR Proof of a Lost Capital',
            km: 'ពិធីអភិសេកនៅមហេន្ទ្របវ៌ត និងភស្តុតាង LiDAR នៃរាជធានីបាត់ខ្លួន',
          },
          evidenceLevel: 'established-evidence',
          uncertaintyNote: {
            en: 'Our main narrative of the 802 CE ceremony comes from the Sdok Kak Thom stele (K.235), carved 250 years later in 1052 CE. Scholars continue to examine what the term "Java" meant in K.235 and the precise ritual meaning of devaraja / kamrateng jagat ta raja.',
            km: 'ព័ត៌មានសំខាន់អំពីពិធីឆ្នាំ ៨០២ បានមកពីសិលាចារឹកស្តុកកក់ធំ (K.235) ដែលចារឹកក្រោយ ២៥០ ឆ្នាំ (គ.ស. ១០៥២)។ អ្នកប្រាជ្ញនៅតែបន្តសិក្សាអំពីអត្ថន័យពិតប្រាកដនៃពាក្យ «ជ្វា» និងពិធីទេវរាជ។',
          },
          sourceIds: ['cik-efeo', 'gap-lidar-evans'],
          glossaryTermIds: ['prasat', 'baray'],
          relatedLandmarkIds: ['phnom-kulen'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Traditional historiography dates the founding of the Khmer Empire to 802 CE, when Prince Jayavarman II—having forged political alliances across Cambodia’s principalities—ascended the forested sandstone plateau of Phnom Kulen (ancient Mahendraparvata, "Mountain of the Great Indra"). According to the celebrated 1052 CE Sdok Kak Thom inscription (K.235), the Brahmin priest Hiranyadama performed a sacred tantric ritual consecrating Jayavarman II as chakravartin (universal monarch) and establishing the protective royal cult of kamrateng jagat ta raja ("the lord of the universe who is king", rendered in Sanskrit as devaraja), declaring that Cambodia would no longer owe allegiance to "Java".',
              km: 'ប្រវត្តិសាស្ត្រប្រពៃណីកំណត់ការបង្កើតអាណាចក្រខ្មែរនៅឆ្នាំ ៨០២ នៅពេលព្រះបាទជ័យវរ្ម័នទី២ ឡើងលើខ្ពង់រាបភ្នំគូលែន (មហេន្ទ្របវ៌ត)។ យោងតាមសិលាចារឹកស្តុកកក់ធំឆ្នាំ ១០៥២ (K.235) ព្រាហ្មណ៍ហិរណ្យទាមបានប្រារព្ធពិធីពិសិដ្ឋអភិសេកព្រះបាទជ័យវរ្ម័នទី២ ជាព្រះចក្រពត្តិ និងបង្កើតពិធី «កម្រតេងជគតតរាជ» (ទេវរាជ) ដោយប្រកាសថាកម្ពុជាលែងស្ថិតក្រោមអំណាច «ជ្វា» ទៀតហើយ។',
            },
            {
              en: 'For over a century, Mahendraparvata remained largely textual, with only scattered brick ruins visible beneath dense mountain forest. In 2012, however, airborne LiDAR laser-scanning led by Damian Evans, Jean-Baptiste Chevance, and APSARA pierced the forest canopy of Phnom Kulen to reveal an astonishing engineered urban grid: wide boulevards, dozens of previously unknown temple mounds, earthen dikes, and an incomplete large reservoir—confirming that Mahendraparvata was indeed a planned early capital.',
              km: 'អស់រយៈពេលជាងមួយសតវត្ស ទីក្រុងមហេន្ទ្របវ៌តត្រូវបានស្គាល់ភាគច្រើនតែក្នុងសិលាចារឹកប៉ុណ្ណោះ។ ប៉ុន្តែនៅឆ្នាំ ២០១២ ការស្កេនឡាស៊ែរ LiDAR ពីលើអាកាសដឹកនាំដោយ ដាមៀន អ៊ីវ៉ាន (Damian Evans) ហ្សង់-បាទីស ឆឺវ៉ង់ (Jean-Baptiste Chevance) និងអាជ្ញាធរជាតិអប្សរា បានទម្លុះគម្របព្រៃភ្នំគូលែន ដោយរកឃើញប្លង់ទីក្រុងដ៏អស្ចារ្យដែលមានផ្លូវធំៗ ទួលប្រាសាទរាប់សិប ទំនប់ដី និងអាងស្តុកទឹក ដែលបញ្ជាក់ថាមហេន្ទ្របវ៌តពិតជារាជធានីបុរាណដែលមានការរៀបចំប្លង់យ៉ាងច្បាស់លាស់។',
            },
          ],
        },
        {
          id: 'hariharalaya-indravarman',
          heading: {
            en: 'Hariharalaya (Roluos): The Architectural Prototype of Angkor',
            km: 'ហរិហរាល័យ (រលួស)៖ គំរូស្ថាបត្យកម្មដើមនៃសម័យអង្គរ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['unesco-angkor', 'efeo-khmer-history'],
          glossaryTermIds: ['baray', 'prasat', 'sandstone', 'laterite'],
          relatedLandmarkIds: ['bakong', 'preah-ko', 'lolei'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Jayavarman II later descended from the Kulen plateau to establish his lasting capital at Hariharalaya (modern Roluos, 13 km southeast of Siem Reap), where he died around 835 CE. Under his successor Indravarman I (r. 877–889 CE), the fundamental triad of Angkorian royal statecraft crystallized: first, an immense artificial reservoir—the Indratataka baray (3.8 km by 800 m)—to store seasonal water; second, an ancestral temple (Preah Ko, dedicated 879 CE) honoring royal parents and predecessors; and third, a grand stepped sandstone temple-mountain (Bakong, dedicated 881 CE) symbolizing Mount Meru at the heart of the kingdom.',
              km: 'ក្រោយមក ព្រះបាទជ័យវរ្ម័នទី២ បានយាងចុះពីភ្នំគូលែនមកតាំងរាជធានីនៅហរិហរាល័យ (តំបន់រលួសសព្វថ្ងៃ) ជាទីដែលព្រះអង្គសោយទិវង្គតប្រហែលឆ្នាំ ៨៣៥។ ក្នុងរជ្ជកាលព្រះបាទឥន្ទ្រវរ្ម័នទី១ (គ.ស. ៨៧៧–៨៨៩) គំរូស្នូលទាំងបីនៃការដឹកនាំរដ្ឋសម័យអង្គរបានលេចរូបរាងច្បាស់៖ ទីមួយគឺបារាយណ៍ឥន្ទ្រតដាក (ប្រវែង ៣,៨ គីឡូម៉ែត្រ) សម្រាប់ស្តុកទឹក; ទីពីរគឺប្រាសាទបុព្វបុរស (ប្រាសាទព្រះគោ គ.ស. ៨៧៩); និងទីបីគឺប្រាសាទភ្នំថ្មភក់ជាន់ថ្នាក់ (ប្រាសាទបាគង គ.ស. ៨៨១) តំណាងឱ្យភ្នំព្រះសុមេរុ។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'LiDAR surveys on Phnom Kulen confirmed Mahendraparvata as a planned 9th-century urban grid.',
          km: 'ការស្កេន LiDAR លើភ្នំគូលែនបានបញ្ជាក់ថាមហេន្ទ្របវ៌តជាទីក្រុងសតវត្សទី ៩ ដែលមានប្លង់រៀបចំច្បាស់លាស់។',
        },
        {
          en: 'Indravarman I established the classic Angkorian triad at Roluos: Baray (Indratataka), ancestral temple (Preah Ko), and state pyramid (Bakong).',
          km: 'ព្រះបាទឥន្ទ្រវរ្ម័នទី១ បានបង្កើតគំរូស្នូលបីនៅរលួស៖ បារាយណ៍ ប្រាសាទបុព្វបុរស (ព្រះគោ) និងប្រាសាទភ្នំ (បាគង)។',
        },
      ],
    },
    {
      id: 'yasodharapura-koh-ker-expansion',
      number: 2,
      title: {
        en: 'Yasodharapura, the Koh Ker Interlude, and Imperial Expansion',
        km: 'យសោធរបុរៈ រាជធានីកោះកេរ និងការពង្រីកអាណាចក្រ',
      },
      subtitle: {
        en: 'Yasovarman I’s move to Phnom Bakheng, Jayavarman IV’s seven-tier pyramid at Koh Ker, Banteay Srei, and Suryavarman I (889 – 1113 CE)',
        km: 'ការផ្លាស់រាជធានីទៅភ្នំបាខែង ប្រាសាទប្រាំពីរជាន់នៅកោះកេរ បន្ទាយស្រី និងព្រះបាទសូរ្យវរ្ម័នទី១ (គ.ស. ៨៨៩ – ១១១៣)',
      },
      quickOverview: {
        en: 'Yasovarman I shifted the capital to Angkor (Yasodharapura) around 890 CE, excavating the 7.5 km East Baray. After Jayavarman IV briefly moved the capital to Koh Ker (928–944 CE), Rajendravarman II returned to Angkor, initiating a flowering of artistry exemplified by Banteay Srei, Ta Keo, the West Baray, and Baphuon.',
        km: 'ព្រះបាទយសោវរ្ម័នទី១ បានផ្លាស់រាជធានីមកអង្គរ (យសោធរបុរៈ) ប្រហែលឆ្នាំ ៨៩០ និងកសាងបារាយណ៍ខាងកើត។ ក្រោយរាជធានីកោះកេរ (៩២៨–៩៤៤) ព្រះបាទរាជេន្ទ្រវរ្ម័នទី២ បានត្រឡប់មកអង្គរវិញ នាំមកនូវស្នាដៃដូចជាបន្ទាយស្រី តាកែវ បារាយណ៍ខាងលិច និងបាពួន។',
      },
      mapFocus: {
        label: { en: 'Yasodharapura (Phnom Bakheng) & Koh Ker', km: 'យសោធរបុរៈ (ភ្នំបាខែង) និងកោះកេរ' },
        coordinates: [103.856, 13.424],
        zoom: 11,
        provinceId: 'siem-reap',
        landmarkId: 'phnom-bakheng',
      },
      sourceIds: ['unesco-angkor', 'unesco-koh-ker', 'efeo-khmer-history'],
      relatedFigureIds: ['yasovarman-i', 'jayavarman-iv', 'rajendravarman-ii', 'suryavarman-i'],
      relatedInscriptionIds: ['k-235', 'k-380'],
      relatedEventIds: ['evt-890-yasodharapura', 'evt-928-koh-ker', 'evt-967-banteay-srei'],
      sections: [
        {
          id: 'yasovarman-to-baphuon',
          heading: {
            en: 'Building the Hydraulic Metropolis and Artistic Milestones',
            km: 'ការកសាងមហានគរធារាសាស្ត្រ និងស្នាដៃសិល្បៈសំខាន់ៗ',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['unesco-angkor', 'unesco-koh-ker', 'efeo-khmer-history'],
          glossaryTermIds: ['baray', 'gopura', 'lintel', 'sandstone'],
          relatedLandmarkIds: ['phnom-bakheng', 'koh-ker', 'banteay-srei', 'pre-rup', 'east-mebon', 'baphuon', 'west-baray'],
          relatedProvinceIds: ['siem-reap', 'preah-vihear'],
          paragraphs: [
            {
              en: 'Upon succeeding his father in 889 CE, King Yasovarman I moved the royal seat northwest from Roluos to the natural hill of Phnom Bakheng, naming the vast new capital Yasodharapura—the geographic anchor of Angkor for the next five centuries. He constructed the colossal East Baray (Yasodharatataka, 7.5 km by 1.8 km) and founded over a hundred ashramas (scholarly and religious retreats) across the kingdom, inscribed in both Khmer and north-Indian Nagari scripts.',
              km: 'ក្រោយឡើងសោយរាជ្យនៅឆ្នាំ ៨៨៩ ព្រះបាទយសោវរ្ម័នទី១ បានផ្លាស់រាជធានីទៅពាយ័ព្យនៅភ្នំបាខែង ដោយដាក់ឈ្មោះថា «យសោធរបុរៈ» ដែលជាស្នូលភូមិសាស្ត្រនៃអង្គរអស់រយៈពេលប្រាំសតវត្សបន្តបន្ទាប់។ ព្រះអង្គបានកសាងបារាយណ៍ខាងកើតដ៏មហិមា (ប្រវែង ៧,៥ គីឡូម៉ែត្រ) និងបង្កើតអាស្រមសិក្សាជាងមួយរយពាសពេញនគរ។',
            },
            {
              en: 'Between 928 and 944 CE, King Jayavarman IV shifted the imperial capital roughly 85 kilometers northeast to Lingapura (modern Koh Ker in Preah Vihear Province, inscribed on the UNESCO World Heritage List in 2023). There, royal engineers built a dramatic 36-meter, seven-tiered sandstone pyramid (Prasat Thom) and sculpted dynamic, oversized mythological figures in motion. When Rajendravarman II returned the capital to Angkor in 944 CE, he erected the East Mebon and Pre Rup; shortly thereafter, in 967 CE, the Brahmin scholar Yajnavaraha consecrated the pink-sandstone jewel of Banteay Srei—a rare non-royal foundation demonstrating the wealth and artistic sophistication of Angkorian scholarly families.',
              km: 'ចន្លោះឆ្នាំ ៩២៨ និង ៩៤៤ ព្រះបាទជ័យវរ្ម័នទី៤ បានផ្លាស់រាជធានីទៅឦសានចម្ងាយប្រមាណ ៨៥ គីឡូម៉ែត្រនៅលិង្គបុរៈ (កោះកេរ ខេត្តព្រះវិហារ ចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO នៅឆ្នាំ ២០២៣) ដោយកសាងប្រាសាទប្រាង្គ ៧ ជាន់កម្ពស់ ៣៦ ម៉ែត្រ។ នៅឆ្នាំ ៩៤៤ ព្រះបាទរាជេន្ទ្រវរ្ម័នទី២ បាននាំរាជធានីត្រឡប់មកអង្គរវិញ កសាងប្រាសាទមេបុណ្យខាងកើត និងប្រែរូប។ បន្ទាប់មកនៅឆ្នាំ ៩៦៧ ព្រាហ្មណ៍យជ្ញវរាហៈ បានកសាងប្រាសាទបន្ទាយស្រីពីថ្មភក់ពណ៌ផ្កាឈូកដ៏ល្អវិចិត្របំផុត។',
            },
            {
              en: 'In the 11th century, Suryavarman I (r. c. 1006–1050 CE) consolidated administrative oaths of loyalty across provincial governors, expanded temple complexes such as Preah Vihear on the Dângrêk escarpment and Phnom Chisor, and initiated the mighty West Baray (8 km by 2.1 km), completed under Udayadityavarman II (who also built the monumental Baphuon pyramid). By 1100 CE, Khmer royal highways, bridges, and provincial temples extended across the Chao Phraya basin, the Khorat Plateau, and the Mekong valley.',
              km: 'នៅសតវត្សទី ១១ ព្រះបាទសូរ្យវរ្ម័នទី១ (គ.ស. ១០០៦–១០៥០) បានពង្រឹងប្រព័ន្ធរដ្ឋបាលតាមរយៈសម្បថស្វាមីភ័ក្តិរបស់មន្ត្រីខេត្ត ពង្រីកប្រាសាទព្រះវិហារ និងភ្នំជីសូរ ព្រមទាំងផ្តួចផ្តើមសាងសង់បារាយណ៍ខាងលិច (ប្រវែង ៨ គីឡូម៉ែត្រ) ដែលត្រូវបានបញ្ចប់ក្នុងរជ្ជកាលព្រះបាទឧទ័យាទិត្យវរ្ម័នទី២ (អ្នកកសាងប្រាសាទបាពួន)។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Yasovarman I established Yasodharapura and the East Baray around 890 CE.',
          km: 'ព្រះបាទយសោវរ្ម័នទី១ ស្ថាបនាយសោធរបុរៈ និងបារាយណ៍ខាងកើតប្រមាណឆ្នាំ ៨៩០។',
        },
        {
          en: 'Koh Ker (928–944 CE) and Banteay Srei (967 CE) showcase extraordinary 10th-century innovation in scale and carving.',
          km: 'កោះកេរ (៩២៨–៩៤៤) និងបន្ទាយស្រី (៩៦៧) បង្ហាញពីភាពច្នៃប្រឌិតដ៏អស្ចារ្យនៃសតវត្សទី ១០។',
        },
      ],
    },
    {
      id: 'suryavarman-ii-and-jayavarman-vii',
      number: 3,
      title: {
        en: 'Suryavarman II, Jayavarman VII, and the Zenith of Monumental Architecture',
        km: 'ព្រះបាទសូរ្យវរ្ម័នទី២ ព្រះបាទជ័យវរ្ម័នទី៧ និងកំពូលនៃស្ថាបត្យកម្មមហាប្រាសាទ',
      },
      subtitle: {
        en: 'Angkor Wat, the Cham crisis of 1177, Angkor Thom, Bayon, 102 hospitals, and highway rest houses (1113 – c. 1218 CE)',
        km: 'អង្គរវត្ត វិបត្តិសង្គ្រាមឆ្នាំ ១១៧៧ អង្គរធំ បាយ័ន មន្ទីរពេទ្យ ១០២ និងធម្មសាលា ១២១ (គ.ស. ១១១៣ – ប្រហែល ១២១៨)',
      },
      quickOverview: {
        en: 'The twelfth century witnessed the empire’s two greatest builders: Suryavarman II, who dedicated Angkor Wat to Vishnu and unified the realm, and Jayavarman VII, who rebuilt Angkor after the 1177 Cham raid into a Mahayana Buddhist capital with Bayon, Ta Prohm, Preah Khan, and a nationwide network of 102 hospitals.',
        km: 'សតវត្សទី ១២ មានព្រះមហាក្សត្រស្ថាបនិកដ៏អស្ចារ្យបំផុតពីរអង្គ៖ ព្រះបាទសូរ្យវរ្ម័នទី២ អ្នកកសាងអង្គរវត្តឧទ្ទិសដល់ព្រះវិស្ណុ និងព្រះបាទជ័យវរ្ម័នទី៧ អ្នកកសាងអង្គរធំ បាយ័ន តាព្រហ្ម ព្រះខ័ន និងមន្ទីរពេទ្យ ១០២ កន្លែងទូទាំងអាណាចក្រ។',
      },
      mapFocus: {
        label: { en: 'Angkor Thom & Bayon, Siem Reap', km: 'អង្គរធំ និងប្រាសាទបាយ័ន ខេត្តសៀមរាប' },
        coordinates: [103.859, 13.441],
        zoom: 13,
        provinceId: 'siem-reap',
        landmarkId: 'bayon',
      },
      sourceIds: ['unesco-angkor', 'apsara-authority', 'cik-efeo', 'chandler-vickery-history'],
      relatedFigureIds: ['suryavarman-ii', 'jayavarman-vii', 'indradevi'],
      relatedInscriptionIds: ['k-273', 'k-908', 'k-485'],
      relatedEventIds: ['evt-1113-angkor-wat', 'evt-1177-cham-raid', 'evt-1181-jayavarman-vii'],
      sections: [
        {
          id: 'suryavarman-ii-reign',
          heading: {
            en: 'Suryavarman II and the Creation of Angkor Wat (1113–c. 1150 CE)',
            km: 'ព្រះបាទសូរ្យវរ្ម័នទី២ និងការកសាងប្រាសាទអង្គរវត្ត (១១១៣–ប្រហែល ១១៥០)',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['unesco-angkor', 'apsara-authority'],
          glossaryTermIds: ['prasat', 'gallery', 'bas-relief', 'moat'],
          relatedLandmarkIds: ['angkor-wat', 'beng-mealea', 'thommanon'],
          relatedProvinceIds: ['siem-reap'],
          paragraphs: [
            {
              en: 'Coming to the throne in 1113 CE after uniting rival branches of the royal house, Suryavarman II re-established diplomatic ties with Song Dynasty China and launched the most harmonious architectural achievement of Khmer civilization: Angkor Wat (examined in full in our dedicated Angkor Wat Flagship Book). Unlike most earlier state temples dedicated to Shiva, Angkor Wat was dedicated to Vishnu—the preserver—and oriented toward the west, combining concentric galleried enclosures, a 190-meter-wide moat, and over 600 meters of narrative bas-reliefs.',
              km: 'ឡើងគ្រងរាជ្យនៅឆ្នាំ ១១១៣ ក្រោយបង្រួបបង្រួមសាខារាជវង្ស ព្រះបាទសូរ្យវរ្ម័នទី២ បានភ្ជាប់ទំនាក់ទំនងការទូតជាមួយរាជវង្សសុងនៃប្រទេសចិន និងកសាងស្នាដៃស្ថាបត្យកម្មដ៏ល្អឥតខ្ចោះបំផុតគឺប្រាសាទអង្គរវត្ត។ ខុសពីប្រាសាទរាជ្យមុនៗដែលភាគច្រើនឧទ្ទិសដល់ព្រះសិវៈ អង្គរវត្តត្រូវបានឧទ្ទិសដល់ព្រះវិស្ណុ និងបែរមុខទៅទិសខាងលិច ដោយមានថែវចម្លាក់ប្រវែងជាង ៦០០ ម៉ែត្រ និងគូទឹកទទឹង ១៩០ ម៉ែត្រ។',
            },
          ],
        },
        {
          id: 'jayavarman-vii-compassion',
          heading: {
            en: 'Jayavarman VII: Rebuilding Angkor Under Mahayana Buddhism',
            km: 'ព្រះបាទជ័យវរ្ម័នទី៧៖ ការកសាងអង្គរឡើងវិញក្រោមព្រះពុទ្ធសាសនាមហាយាន',
          },
          evidenceLevel: 'established-evidence',
          sourceIds: ['cik-efeo', 'unesco-angkor', 'apsara-authority'],
          glossaryTermIds: ['gopura', 'naga-balustrade', 'bas-relief'],
          relatedLandmarkIds: ['bayon', 'angkor-thom', 'ta-prohm', 'preah-khan', 'neak-pean', 'banteay-chhmar'],
          relatedProvinceIds: ['siem-reap', 'banteay-meanchey'],
          paragraphs: [
            {
              en: 'In 1177 CE, naval forces from Champa sailed up the Mekong and Tonle Sap rivers to sack Angkor, plunging the realm into crisis. Rallying Khmer resistance, Prince Jayavarman expelled the invaders in decisive naval and land battles (vividly carved on the outer galleries of the Bayon and Banteay Chhmar) and was crowned Jayavarman VII in 1181 CE. Already in his fifties, he launched the largest public-works and temple-building program in Cambodian history.',
              km: 'នៅឆ្នាំ ១១៧៧ កងទ័ពជើងទឹកចាម្ប៉ាបានចូលតាមទន្លេមេគង្គ និងបឹងទន្លេសាបមកវាយប្រហារអង្គរ។ ព្រះអង្គម្ចាស់ជ័យវរ្ម័នបានដឹកនាំកងទ័ពខ្មែររំដោះប្រទេសវិញ (ដែលមានឆ្លាក់លើជញ្ជាំងប្រាសាទបាយ័ន និងបន្ទាយឆ្មារ) ហើយឡើងគ្រងរាជ្យជាព្រះបាទជ័យវរ្ម័នទី៧ នៅឆ្នាំ ១១៨១ ដោយចាប់ផ្តើមកម្មវិធីសាងសង់សាធារណៈ និងប្រាសាទដ៏ធំធេងបំផុតក្នុងប្រវត្តិសាស្ត្រកម្ពុជា។',
            },
            {
              en: 'Embracing Mahayana Buddhism—and supported by his erudite Queens Jayarajadevi and Indradevi (author of the eloquent Sanskrit Phimeanakas inscription K.485)—Jayavarman VII constructed the 9-square-kilometer fortified city of Angkor Thom, guarded by five monumental gates and centered on the enigmatic face-towers of the Bayon. He dedicated Ta Prohm (1186 CE, inscription K.273) to his mother as Prajnaparamita, Preah Khan (1191 CE, inscription K.908) to his father as Lokeshvara, and the healing island-shrine of Neak Pean. Beyond temples, his stele inscriptions record 102 hospitals (arogyasala) open to all four social classes, 121 fire-shrine rest houses (dharmasala) along imperial highways, and stone bridges spanning rivers—declaring memorably in his hospital edicts that "the bodily pain of his subjects became in him a pain of the soul, more grievous than his own."',
              km: 'ដោយគោរពព្រះពុទ្ធសាសនាមហាយាន និងមានការជ្រោមជ្រែងពីព្រះមហេសីជ័យរាជទេវី និងព្រះនាងឥន្ទ្រទេវី (អ្នកនិពន្ធសិលាចារឹកសំស្ក្រឹតប្រាសាទភិមានអាកាស K.485) ព្រះបាទជ័យវរ្ម័នទី៧ បានកសាងរាជធានីអង្គរធំទំហំ ៩ គីឡូម៉ែត្រការ៉េ មានក្លោងទ្វារធំ ៥ និងប្រាសាទបាយ័ននៅចំកណ្តាល។ ព្រះអង្គកសាងប្រាសាទតាព្រហ្ម (១១៨៦) ឧទ្ទិសដល់ព្រះមាតា ប្រាសាទព្រះខ័ន (១១៩១) ឧទ្ទិសដល់ព្រះបិតា និងប្រាសាទនាគព័ន្ធ។ ក្រៅពីប្រាសាទ សិលាចារឹកកត់ត្រាការកសាងមន្ទីរពេទ្យ (អរោគ្យសាលា) ចំនួន ១០២ កន្លែងសម្រាប់ប្រជារាស្ត្រគ្រប់វណ្ណៈ ធម្មសាលា ១២១ តាមដងផ្លូវ និងស្ពានថ្ម ដោយសិលាចារឹកមន្ទីរពេទ្យបានចារឹកពាក្យដ៏ល្បីល្បាញថា «ទុក្ខរបស់ប្រជារាស្ត្រ គឺជាទុក្ខរបស់ព្រះមហាក្សត្រ ខ្លាំងជាងទុក្ខផ្ទាល់ព្រះអង្គទៅទៀត»។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Jayavarman VII’s inscriptions document 102 hospitals and 121 highway rest houses alongside Angkor Thom, Bayon, Ta Prohm, and Preah Khan.',
          km: 'សិលាចារឹកព្រះបាទជ័យវរ្ម័នទី៧ កត់ត្រាមន្ទីរពេទ្យ ១០២ និងធម្មសាលា ១២១ រួមជាមួយអង្គរធំ បាយ័ន តាព្រហ្ម និងព្រះខ័ន។',
        },
        {
          en: 'Queen Indradevi composed the Sanskrit Phimeanakas stele (K.485), one of Southeast Asia’s finest works of female classical scholarship.',
          km: 'ព្រះនាងឥន្ទ្រទេវីបាននិពន្ធសិលាចារឹកសំស្ក្រឹតប្រាសាទភិមានអាកាស (K.485) ដែលជាស្នាដៃអក្សរសាស្ត្រស្ត្រីដ៏ឧត្តមបំផុត។',
        },
      ],
    },
    {
      id: 'transformation-of-angkor',
      number: 4,
      title: {
        en: 'Rethinking the "Decline": Angkor’s Multi-Causal Transformation',
        km: 'ការពិនិត្យឡើងវិញអំពី «ការធ្លាក់ចុះ»៖ ការផ្លាស់ប្តូរចម្រុះកត្តានៃអង្គរ',
      },
      subtitle: {
        en: 'Climate megadroughts, hydraulic fragility, Theravada Buddhism, maritime trade shifts, and Ayutthaya conflicts (13th – 15th century)',
        km: 'គ្រោះរាំងស្ងួតដ៏យូរ ភាពផុយស្រួយនៃប្រព័ន្ធធារាសាស្ត្រ ពុទ្ធសាសនាថេរវាទ ការផ្លាស់ប្តូរពាណិជ្ជកម្ម និងសង្គ្រាមជាមួយអយុធ្យា',
      },
      quickOverview: {
        en: 'Modern archaeology rejects the old myth that Angkor vanished overnight after a single 1431 war. Tree-ring paleoclimate records, sediment cores, and excavations show a gradual, multi-causal shift driven by severe 14th–15th century monsoon droughts and floods, strained hydraulic canals, rising maritime commerce along the Mekong, and political rivalry with Ayutthaya.',
        km: 'បុរាណវិទ្យាទំនើបបដិសេធគំនិតចាស់ថាអង្គរត្រូវបានបោះបង់ភ្លាមៗដោយសារសង្គ្រាមឆ្នាំ ១៤៣១ តែមួយមុខ។ ភស្តុតាងអាកាសធាតុបុរាណ និងកំណាយបង្ហាញពីការផ្លាស់ប្តូរបន្តិចម្តងៗដោយសារគ្រោះរាំងស្ងួតនិងទឹកជំនន់ធ្ងន់ធ្ងរ ការខូចខាតប្រព័ន្ធធារាសាស្ត្រ ការទាក់ទាញនៃពាណិជ្ជកម្មសមុទ្រ និងសង្គ្រាមជាមួយអយុធ្យា។',
      },
      sourceIds: ['gap-lidar-evans', 'chandler-vickery-history', 'apsara-authority'],
      relatedFigureIds: ['ponhea-yat'],
      relatedInscriptionIds: [],
      relatedEventIds: ['evt-1296-zhou-daguan', 'evt-1431-angkor-transition'],
      sections: [
        {
          id: 'multi-causal-evidence',
          heading: {
            en: 'Why No Single Event Explains Angkor’s Transformation',
            km: 'ហេតុអ្វីគ្មានព្រឹត្តិការណ៍តែមួយណាអាចពន្យល់ពីការផ្លាស់ប្តូរអង្គរបាន',
          },
          evidenceLevel: 'archaeological-interpretation',
          uncertaintyNote: {
            en: 'Scholars debate the relative weight of climate shocks, economic pull toward Mekong maritime ports, and Siamese military campaigns in the 14th–15th centuries. Importantly, Angkor Wat itself was never fully abandoned.',
            km: 'អ្នកប្រាជ្ញនៅតែពិភាក្សាអំពីទម្ងន់នៃកត្តានីមួយៗរវាងអាកាសធាតុ ពាណិជ្ជកម្មសមុទ្រ និងសង្គ្រាម។ ចំណុចសំខាន់គឺប្រាសាទអង្គរវត្តមិនដែលត្រូវបានបោះបង់ចោលទាំងស្រុងឡើយ។',
          },
          sourceIds: ['gap-lidar-evans', 'chandler-vickery-history'],
          glossaryTermIds: ['baray'],
          relatedLandmarkIds: ['angkor-wat', 'bayon', 'west-baray'],
          relatedProvinceIds: ['siem-reap', 'phnom-penh'],
          paragraphs: [
            {
              en: 'For much of the twentieth century, popular summaries attributed the end of classical Angkor to a single dramatic catastrophe: the 1431 CE capture of Angkor Thom by the Thai kingdom of Ayutthaya. Contemporary multidisciplinary research—combining paleoclimate tree-ring data from Vietnamese cypresses (Fokienia hodginsii), sediment cores from the West Baray and Angkor Thom moat, and Greater Angkor Project excavations—has replaced that simplistic narrative with a far richer multi-causal picture.',
              km: 'អស់រយៈពេលជាច្រើនទសវត្សរ៍ ការសង្ខេបទូទៅច្រើនសន្មតថាការបញ្ចប់សម័យអង្គរកើតឡើងដោយសារមហន្តរាយតែមួយគត់ គឺការវាយលុករបស់អយុធ្យានៅឆ្នាំ ១៤៣១។ ការស្រាវជ្រាវពហុជំនាញទំនើប ដោយផ្សំទិន្នន័យរង្វង់ដើមឈើបុរាណ ស្រទាប់ដីល្បាប់ក្នុងបារាយណ៍ និងកំណាយរបស់គម្រោង Greater Angkor បានជំនួសការពន្យល់សាមញ្ញនោះដោយរូបភាពចម្រុះកត្តាដែលមានភស្តុតាងរឹងមាំជាង។',
            },
            {
              en: 'First, tree-ring chronologies document two severe multi-decade megadroughts across mainland Southeast Asia during the mid-14th and early 15th centuries, punctuated by unusually intense monsoon deluges. Because Angkor’s vast 1,000-square-kilometer hydraulic web was tightly interdependent, extreme floods eroded canal banks and silted spillways faster than strained royal labor could repair them. Second, regional trade was booming along coastal and riverine corridors under Ming Dynasty maritime policies, pulling Khmer elites southward toward the Chaktomuk river junction (modern Phnom Penh), Longvek, and direct sea access. Third, the spread of Theravada Buddhism reshaped royal ideology away from colossal stone state temples toward simpler wooden monasteries and community merit-making. Military pressures from Ayutthaya accelerated a demographic and political realignment that was already well underway—and as excavations and 16th-century inscriptions prove, monks, pilgrims, and villagers continued living around and worshiping at Angkor Wat for centuries afterward.',
              km: 'ទីមួយ ទិន្នន័យរង្វង់ដើមឈើបង្ហាញពីគ្រោះរាំងស្ងួតដ៏ធ្ងន់ធ្ងរអូសបន្លាយច្រើនទសវត្សរ៍នៅពាក់កណ្តាលសតវត្សទី ១៤ និងដើមសតវត្សទី ១៥ ឆ្លាស់គ្នាជាមួយទឹកជំនន់មូសុងយ៉ាងខ្លាំងក្លា ដែលបំផ្លាញប្រព័ន្ធប្រឡាយ និងទំនប់ធារាសាស្ត្រដ៏ស្មុគស្មាញរបស់អង្គរ។ ទីពីរ ពាណិជ្ជកម្មសមុទ្រក្នុងតំបន់កំពុងរីកចម្រើនខ្លាំង ដែលទាក់ទាញរាជវង្សខ្មែរឱ្យផ្លាស់មកតំបន់ចតុមុខ និងលង្វែកដើម្បីងាយស្រួលទាក់ទងផ្លូវទឹកសមុទ្រ។ ទីបី ការរីកសាយភាយនៃព្រះពុទ្ធសាសនាថេរវាទបានផ្លាស់ប្តូរទម្រង់សំណង់សាសនាពីប្រាសាទថ្មធំៗមកជាវត្តអារាមឈើ។ សង្គ្រាមជាមួយអយុធ្យាគ្រាន់តែជំរុញឱ្យដំណើរផ្លាស់ប្តូរនេះកាន់តែលឿនប៉ុណ្ណោះ ហើយប្រាសាទអង្គរវត្តនៅតែមានព្រះសង្ឃ និងពុទ្ធបរិស័ទគោរពបូជាជាបន្តបន្ទាប់។',
            },
          ],
        },
      ],
      keyTakeaways: [
        {
          en: 'Paleoclimate tree rings reveal severe 14th–15th century megadroughts and extreme floods that fractured Angkor’s hydraulic network.',
          km: 'ភស្តុតាងអាកាសធាតុបុរាណបង្ហាញពីគ្រោះរាំងស្ងួត និងទឹកជំនន់ធ្ងន់ធ្ងរនាសតវត្សទី ១៤–១៥ ដែលប៉ះពាល់ប្រព័ន្ធធារាសាស្ត្រអង្គរ។',
        },
        {
          en: 'The southward move to Chaktomuk and Longvek was an active pivot toward maritime trade and Theravada cultural resilience, not a total abandonment.',
          km: 'ការផ្លាស់រាជធានីមកតំបន់ចតុមុខ និងលង្វែក គឺជាការបង្វែរទិសដៅយ៉ាងសកម្មទៅរកពាណិជ្ជកម្មសមុទ្រ និងវប្បធម៌ថេរវាទ។',
        },
      ],
    },
  ],
};
