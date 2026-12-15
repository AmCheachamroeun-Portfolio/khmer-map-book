type Localized = { en: string; km: string };

export interface RouteMetadata {
  title: Localized;
  description: Localized;
  type?: 'Place' | 'Book' | 'Chapter' | 'VisualArtwork' | 'Article';
}

export const SITE_ORIGIN = 'https://khmer-map-book.vercel.app';
export const SOCIAL_IMAGE = `${SITE_ORIGIN}/brand/og-card.png`;

const home: RouteMetadata = {
  title: { en: 'Interactive Atlas of Cambodia', km: 'អាត្លាសអន្តរកម្មនៃប្រទេសកម្ពុជា' },
  description: {
    en: 'Explore Cambodia’s 25 administrative divisions, 210 districts, municipalities and khans, landmarks and cultural heritage through a bilingual atlas and digital library.',
    km: 'ស្វែងយល់អំពីរាជធានី-ខេត្តទាំង ២៥ ស្រុក ក្រុង និងខណ្ឌទាំង ២១០ ព្រមទាំងទីតាំងសំខាន់ៗ និងបេតិកភណ្ឌកម្ពុជា តាមរយៈអាត្លាស និងបណ្ណាល័យឌីជីថលពីរភាសា។',
  },
};

function page(en: string, km: string, descriptionEn: string, descriptionKm: string): RouteMetadata {
  return { title: { en, km }, description: { en: descriptionEn, km: descriptionKm } };
}

export const STATIC_ROUTE_METADATA: Record<string, RouteMetadata> = {
  '/': home,
  '/geography': page('Geography of Cambodia', 'ភូមិសាស្ត្រកម្ពុជា', 'Explore Cambodia’s rivers, mountains, and protected landscapes.', 'ស្វែងយល់ពីទន្លេ ភ្នំ និងតំបន់ការពារធម្មជាតិនៅកម្ពុជា។'),
  '/history': page('History of Cambodia', 'ប្រវត្តិសាស្ត្រកម្ពុជា', 'Discover historical periods, capitals, and cultural traditions of Cambodia.', 'ស្វែងយល់ពីសម័យប្រវត្តិសាស្ត្រ រាជធានីបុរាណ និងប្រពៃណីកម្ពុជា។'),
  '/stories': page('Interactive Story Maps', 'ផែនទីរឿងរ៉ាវអន្តរកម្ម', 'Follow stories of Cambodia through geographically linked chapters.', 'តាមដានរឿងរ៉ាវអំពីកម្ពុជាតាមជំពូកដែលភ្ជាប់ជាមួយទីតាំងលើផែនទី។'),
  '/journeys': page('Virtual Cambodia Journeys', 'ដំណើរនិម្មិតទូទាំងកម្ពុជា', 'Follow guided virtual journeys across Cambodian landscapes.', 'តាមដានដំណើរនិម្មិតឆ្លងកាត់ទេសភាពនានានៅកម្ពុជា។'),
  '/tours': page('Guided Geographic Tours', 'ដំណើរទស្សនាភូមិសាស្ត្រ', 'Explore related places with guided tours of Cambodia.', 'ស្វែងយល់ពីទីកន្លែងដែលទាក់ទងគ្នាតាមរយៈដំណើរទស្សនាកម្ពុជា។'),
  '/discover': page('Discover Cambodia', 'ស្វែងយល់ពីកម្ពុជា', 'Browse curated places and collections in the Cambodia atlas.', 'ស្វែងរកទីកន្លែង និងបណ្ដុំឯកសារដែលបានជ្រើសរើសក្នុងអាត្លាសកម្ពុជា។'),
  '/learn': page('Learning Hub', 'មជ្ឈមណ្ឌលសិក្សា', 'Study Cambodian geography and heritage through quizzes and guided learning.', 'សិក្សាភូមិសាស្ត្រ និងបេតិកភណ្ឌកម្ពុជាតាមរយៈសំណួរ និងមេរៀនណែនាំ។'),
  '/compare': page('Compare Provinces', 'ប្រៀបធៀបខេត្ត', 'Compare geographic and demographic profiles of Cambodian provinces.', 'ប្រៀបធៀបភូមិសាស្ត្រ និងប្រជាសាស្ត្ររបស់ខេត្តនានានៅកម្ពុជា។'),
  '/timeline': page('Historical Timeline', 'បន្ទាត់ពេលវេលាប្រវត្តិសាស្ត្រ', 'Explore Cambodian historical events through a map and timeline.', 'ស្វែងយល់ពីព្រឹត្តិការណ៍ប្រវត្តិសាស្ត្រកម្ពុជាតាមរយៈផែនទី និងបន្ទាត់ពេលវេលា។'),
  '/layers': page('Atlas Map Layers', 'ស្រទាប់ផែនទីអាត្លាស', 'Choose atlas layers for terrain, boundaries, and landmarks.', 'ជ្រើសរើសស្រទាប់ផែនទីសម្រាប់សណ្ឋានដី ព្រំប្រទល់ និងទីតាំងសំខាន់ៗ។'),
  '/tools': page('Geographic Tools', 'ឧបករណ៍ភូមិសាស្ត្រ', 'Measure distances and explore routes in the Cambodia atlas.', 'វាស់ចម្ងាយ និងស្វែងរកផ្លូវក្នុងអាត្លាសកម្ពុជា។'),
  '/collections': page('Saved Places & Collections', 'ទីកន្លែង និងបណ្ដុំដែលបានរក្សាទុក', 'Manage saved places and personal collections on this device.', 'គ្រប់គ្រងទីកន្លែង និងបណ្ដុំផ្ទាល់ខ្លួននៅលើឧបករណ៍នេះ។'),
  '/museum': page('Digital Heritage Museum', 'សារមន្ទីរបេតិកភណ្ឌឌីជីថល', 'Explore Khmer sculptures, inscriptions and museum objects with documented origins.', 'ស្វែងយល់ពីចម្លាក់ សិលាចារឹក និងវត្ថុសារមន្ទីរខ្មែរដែលមានឯកសារអំពីប្រភព។'),
  '/glossary': page('Cultural & Geographic Glossary', 'សទ្ទានុក្រមវប្បធម៌ និងភូមិសាស្ត្រ', 'Look up Khmer and English terms for Cambodian geography and heritage.', 'ស្វែងរកនិយមន័យពាក្យខ្មែរ និងអង់គ្លេសស្ដីពីភូមិសាស្ត្រ និងបេតិកភណ្ឌកម្ពុជា។'),
  '/listen': page('Audiobooks & Audio Encyclopedia', 'សៀវភៅសំឡេង និងសព្វវចនាធិប្បាយសំឡេង', 'Listen to available recordings and browser narration in Khmer and English.', 'ស្តាប់សំឡេងថតទុកដែលមាន និងសំឡេងកម្មវិធីរុករកជាភាសាខ្មែរ និងអង់គ្លេស។'),
  '/library': page('Khmer Digital Library', 'បណ្ណាល័យឌីជីថលខ្មែរ', 'Read bilingual books and discover documented sources on Cambodian history and heritage.', 'អានសៀវភៅពីរភាសា និងស្វែងរកឯកសារយោងអំពីប្រវត្តិសាស្ត្រ និងបេតិកភណ្ឌកម្ពុជា។'),
};

export function getStaticRouteMetadata(path: string) {
  return STATIC_ROUTE_METADATA[path === '/quiz' ? '/learn' : path] ?? home;
}
