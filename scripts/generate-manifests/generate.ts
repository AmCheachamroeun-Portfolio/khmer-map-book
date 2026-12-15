import fs from 'node:fs';
import { DATA_SOURCES_LIST } from '../../src/data/sources.ts';
import { writeSitemap } from './sitemap.ts';

const today = new Date().toISOString().slice(0, 10);
const urlCount = await writeSitemap();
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
  `Generated public/sitemap.xml (${urlCount} URLs) and public/sources-manifest.json (${DATA_SOURCES_LIST.length} sources).`,
);
