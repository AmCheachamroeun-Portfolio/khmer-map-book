import { writeFileSync } from 'node:fs';
import { LANDMARKS } from '../../src/data/landmarks.ts';
import { loadAllDigitalBooks } from '../../src/data/library/catalog.ts';
import { MUSEUM_ARTIFACTS } from '../../src/data/museum-artifacts.ts';
import { PROVINCES } from '../../src/data/provinces.ts';
import { STORY_MAPS } from '../../src/data/stories.ts';
import { SITE_ORIGIN, STATIC_ROUTE_METADATA } from '../../src/services/routeMetadata.ts';

export async function writeSitemap(output = 'public/sitemap.xml') {
  const books = await loadAllDigitalBooks();
  const paths = new Set([
    ...Object.keys(STATIC_ROUTE_METADATA).filter((path) => path !== '/collections'),
    ...STORY_MAPS.map((story) => `/stories/${story.id}`),
    ...MUSEUM_ARTIFACTS.map((artifact) => `/museum/${artifact.id}`),
    ...PROVINCES.flatMap((province) => [`/province/${province.id}`, `/book/province/${province.id}`]),
    ...LANDMARKS.flatMap((landmark) => [`/landmark/${landmark.id}`, `/book/landmark/${landmark.id}`]),
    ...books.flatMap((book) => [
      `/library/${book.id}`,
      ...book.chapters.map((chapter) => `/library/${book.id}/${chapter.id}`),
    ]),
  ]);
  const urls = [...paths].sort().map((path) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`);
  writeFileSync(output, [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'));
  return paths.size;
}
