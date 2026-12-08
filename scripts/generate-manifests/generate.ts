import fs from 'node:fs';
import { LANDMARKS } from '../../src/data/landmarks.ts';
import { MUSEUM_ARTIFACTS } from '../../src/data/museum-artifacts.ts';
import { PROVINCES } from '../../src/data/provinces.ts';
import { DATA_SOURCES_LIST } from '../../src/data/sources.ts';
import { STORY_MAPS } from '../../src/data/stories.ts';

const SITE_URL = process.env.VITE_SITE_URL || 'https://khmer-map-book.vercel.app';
const today = new Date().toISOString().slice(0, 10);

const urls = [
  '/',
  '/stories',
  '/tours',
  '/discover',
  '/quiz',
  '/museum',
  '/glossary',
  '/compare',
  '/timeline',
  '/layers',
  '/tools',
  '/collections',
  ...STORY_MAPS.map((s) => `/stories/${s.id}`),
  ...MUSEUM_ARTIFACTS.map((a) => `/museum/${a.id}`),
  ...PROVINCES.flatMap((p) => [`/province/${p.id}`, `/book/province/${p.id}`]),
  ...LANDMARKS.flatMap((l) => [`/landmark/${l.id}`, `/book/landmark/${l.id}`]),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync('public/sitemap.xml', sitemap, 'utf-8');
fs.writeFileSync(
  'public/sources-manifest.json',
  JSON.stringify(
    { generatedAt: today, totalSources: DATA_SOURCES_LIST.length, sources: DATA_SOURCES_LIST },
    null,
    2,
  ),
  'utf-8',
);

console.log(
  `Generated public/sitemap.xml (${urls.length} URLs) and public/sources-manifest.json (${DATA_SOURCES_LIST.length} sources).`,
);
