#!/usr/bin/env node
/**
 * Probe Wikimedia Commons for:
 * 1. Genuine Public Domain / archival historical photos of Cambodia (1860s-1930s) for Then & Now.
 * 2. Authentic Khmer museum artifacts (sculptures, bronzes, inscriptions, lintels) for Digital Heritage Museum.
 * 3. Genuine 360-degree equirectangular panoramas of Angkor / Cambodia.
 */

const UA = 'KhmerMapBook/1.0 (https://github.com/khmer-map-book; educational digital atlas)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function searchCommons(query, limit = 8) {
  const params = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: `${query} filetype:bitmap`,
    srnamespace: '6',
    srlimit: String(limit),
    format: 'json',
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': UA },
  });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.query?.search ?? []).map((h) => h.title);
}

async function getMeta(titles) {
  if (titles.length === 0) return [];
  const params = new URLSearchParams({
    action: 'query',
    titles: titles.slice(0, 25).join('|'),
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    format: 'json',
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': UA },
  });
  const data = await res.json();
  return Object.values(data.query?.pages ?? [])
    .filter((p) => p.imageinfo?.[0])
    .map((p) => {
      const ii = p.imageinfo[0];
      const m = ii.extmetadata ?? {};
      return {
        title: p.title,
        w: ii.width,
        h: ii.height,
        ratio: +(ii.width / Math.max(1, ii.height)).toFixed(2),
        lic: (m.LicenseShortName?.value || '').replace(/<[^>]+>/g, '').trim(),
        date: (m.DateTimeOriginal?.value || '').replace(/<[^>]+>/g, '').trim().slice(0, 30),
        artist: (m.Artist?.value || '').replace(/<[^>]+>/g, '').trim().slice(0, 50),
      };
    });
}

console.log('=== 1. Historical Archival Photos (Then & Now) ===');
for (const q of [
  'Angkor Wat Gsell OR Thomson OR 1866 OR 1900 OR 1920',
  'Bayon Angkor 1900 OR 1920 OR 1930 OR Gsell',
  'Phnom Penh Royal Palace 1900 OR 1920 OR postcard',
  'Wat Phnom 1900 OR 1910 OR 1920 OR postcard',
]) {
  const hits = await searchCommons(q, 5);
  await sleep(300);
  const meta = await getMeta(hits);
  console.log(`Query: ${q}`);
  for (const m of meta.filter((x) => x.w >= 700)) {
    console.log(`  - ${m.title} (${m.w}x${m.h}, ${m.lic}, date="${m.date}")`);
  }
  await sleep(300);
}

console.log('\n=== 2. 360 Equirectangular Panoramas ===');
for (const q of ['Angkor equirectangular OR photosphere OR "360"', 'Cambodia equirectangular OR photosphere']) {
  const hits = await searchCommons(q, 8);
  await sleep(300);
  const meta = await getMeta(hits);
  console.log(`Query: ${q}`);
  for (const m of meta.filter((x) => x.w >= 2000 && x.ratio >= 1.9 && x.ratio <= 2.1)) {
    console.log(`  - [2:1 EQUIRECT] ${m.title} (${m.w}x${m.h}, ratio=${m.ratio}, ${m.lic})`);
  }
  await sleep(300);
}
