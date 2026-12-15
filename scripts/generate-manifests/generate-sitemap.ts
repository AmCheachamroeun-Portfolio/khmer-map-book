import { writeSitemap } from './sitemap.ts';

const output = process.argv[2] ?? 'public/sitemap.xml';
console.log(`Generated ${output} (${await writeSitemap(output)} URLs).`);
