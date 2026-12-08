#!/usr/bin/env node
/**
 * Brand Identity & GeoJSON-Derived Logo Generator for Khmer Map Book.
 *
 * Derives Cambodia's exact geographic silhouette directly from the verified
 * geoBoundaries ADM0 dataset (cosine-latitude corrected, Douglas-Peucker simplified),
 * combines it with a refined open-book motif and subtle topographic contour lines,
 * and emits all SVG & PNG brand assets under public/brand/.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ADM0_PATH = 'scripts/collect-data/raw/cambodia-adm0-full.geojson';
const FALLBACK_ADM0 = 'public/geo/country/cambodia-adm0.geojson';
const OUT_DIR = 'public/brand';

function perpDist(pt, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  if (dx === 0 && dy === 0) return Math.hypot(pt[0] - a[0], pt[1] - a[1]);
  const t = ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / (dx * dx + dy * dy);
  const px = a[0] + t * dx;
  const py = a[1] + t * dy;
  return Math.hypot(pt[0] - px, pt[1] - py);
}

function rdp(points, epsilon) {
  if (points.length < 3) return points;
  let maxDist = 0;
  let idx = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = perpDist(points[i], points[0], points[points.length - 1]);
    if (d > maxDist) {
      maxDist = d;
      idx = i;
    }
  }
  if (maxDist > epsilon) {
    const left = rdp(points.slice(0, idx + 1), epsilon);
    const right = rdp(points.slice(idx), epsilon);
    return [...left.slice(0, -1), ...right];
  }
  return [points[0], points[points.length - 1]];
}

function getMainlandRing(geojson) {
  const geom = geojson.features[0].geometry;
  let bestRing = [];
  if (geom.type === 'Polygon') {
    bestRing = geom.coordinates[0];
  } else if (geom.type === 'MultiPolygon') {
    for (const poly of geom.coordinates) {
      if (poly[0].length > bestRing.length) bestRing = poly[0];
    }
  }
  return bestRing;
}

function ringToSvgPath(ring, box, epsilon) {
  // Cosine-latitude projection around Cambodia's center latitude (12.5 deg N)
  const cosLat = Math.cos((12.5 * Math.PI) / 180);
  const projected = ring.map(([lon, lat]) => [lon * cosLat, -lat]);

  // Simplify with Ramer-Douglas-Peucker
  const simplified = rdp(projected, epsilon);

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const [x, y] of simplified) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }

  const w = maxX - minX;
  const h = maxY - minY;
  const scale = Math.min(box.width / w, box.height / h);
  const offX = box.x + (box.width - w * scale) / 2;
  const offY = box.y + (box.height - h * scale) / 2;

  const pts = simplified.map(([x, y]) => [
    +(offX + (x - minX) * scale).toFixed(2),
    +(offY + (y - minY) * scale).toFixed(2),
  ]);

  const d =
    `M ${pts[0][0]} ${pts[0][1]} ` +
    pts
      .slice(1, -1)
      .map((p) => `L ${p[0]} ${p[1]}`)
      .join(' ') +
    ' Z';

  return { d, vertexCount: pts.length };
}

function buildSymbolContent(cambodiaPath, palette) {
  const { bookFill, bookStroke, spineStroke, contourStroke, mapFill, mapStroke, accentDot } = palette;
  return `
    <!-- Open book base (left & right pages with architectural spine) -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <!-- Outer book cover ledge -->
      <path d="M 7 50.5 C 16 47.5, 25 47.5, 32 51.5 C 39 47.5, 48 47.5, 57 50.5" stroke="${spineStroke}" stroke-width="2.4" opacity="0.88" />
      <!-- Left page -->
      <path d="M 9 16 C 17 13.5, 25.5 14.5, 32 19 L 32 48.5 C 25.5 44.5, 17 44, 9 46.5 Z" fill="${bookFill}" stroke="${bookStroke}" stroke-width="2.1" />
      <!-- Right page -->
      <path d="M 55 16 C 47 13.5, 38.5 14.5, 32 19 L 32 48.5 C 38.5 44.5, 47 44, 55 46.5 Z" fill="${bookFill}" stroke="${bookStroke}" stroke-width="2.1" />
      <!-- Subtle geographic contour arcs across the open atlas spread -->
      <path d="M 13 24 C 19 22, 24 23, 29 25.5" stroke="${contourStroke}" stroke-width="0.9" opacity="0.45" />
      <path d="M 35 25.5 C 40 23, 45 22, 51 24" stroke="${contourStroke}" stroke-width="0.9" opacity="0.45" />
      <path d="M 13 40.5 C 18.5 39, 24 39.5, 29 41.5" stroke="${contourStroke}" stroke-width="0.9" opacity="0.45" />
      <path d="M 35 41.5 C 40 39.5, 45.5 39, 51 40.5" stroke="${contourStroke}" stroke-width="0.9" opacity="0.45" />
      <!-- Center book spine crease -->
      <line x1="32" y1="19" x2="32" y2="48.5" stroke="${spineStroke}" stroke-width="1.4" opacity="0.55" />
    </g>
    <!-- Authentic GeoJSON-derived Cambodia silhouette rising across the open atlas spread -->
    <path d="${cambodiaPath}" fill="${mapFill}" stroke="${mapStroke}" stroke-width="1.35" stroke-linejoin="round" />
    <!-- Subtle Tonle Sap / Heartland reference point -->
    <circle cx="30.6" cy="30.8" r="1.45" fill="${accentDot}" />
  `;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  let raw;
  try {
    raw = await fs.readFile(ADM0_PATH, 'utf-8');
  } catch {
    raw = await fs.readFile(FALLBACK_ADM0, 'utf-8');
  }
  const geojson = JSON.parse(raw);
  const ring = getMainlandRing(geojson);

  // Silhouette positioned harmoniously inside the 64x64 open-book canvas
  const { d: cambodiaDetail, vertexCount } = ringToSvgPath(
    ring,
    { x: 17.5, y: 17.5, width: 29.5, height: 24.5 },
    0.075,
  );
  // Slightly simplified silhouette for 16px-32px favicon legibility
  const { d: cambodiaFavicon } = ringToSvgPath(
    ring,
    { x: 17.5, y: 17.5, width: 29.5, height: 24.5 },
    0.11,
  );

  console.log(`Derived Cambodia silhouette from verified ADM0 GeoJSON (${ring.length} raw pts -> ${vertexCount} clean SVG vertices)`);

  const lightPalette = {
    bookFill: '#F7F5EF',
    bookStroke: '#193C34',
    spineStroke: '#A5824E',
    contourStroke: '#A5824E',
    mapFill: '#193C34',
    mapStroke: '#F7F5EF',
    accentDot: '#C6AD8B',
  };

  const darkPalette = {
    bookFill: '#192321',
    bookStroke: '#C6AD8B',
    spineStroke: '#A5824E',
    contourStroke: '#608B9D',
    mapFill: '#C6AD8B',
    mapStroke: '#192321',
    accentDot: '#193C34',
  };

  const monoPalette = {
    bookFill: 'none',
    bookStroke: 'currentColor',
    spineStroke: 'currentColor',
    contourStroke: 'currentColor',
    mapFill: 'currentColor',
    mapStroke: 'none',
    accentDot: 'none',
  };

  // 1. Standalone Symbol (Light)
  const symbolLightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Khmer Map Book symbol">
  <title>Khmer Map Book</title>
  ${buildSymbolContent(cambodiaDetail, lightPalette)}
</svg>
`;

  // 2. Standalone Symbol (Dark)
  const symbolDarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Khmer Map Book symbol">
  <title>Khmer Map Book</title>
  ${buildSymbolContent(cambodiaDetail, darkPalette)}
</svg>
`;

  // 3. Monochrome Symbol
  const symbolMonoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Khmer Map Book monochrome symbol">
  <title>Khmer Map Book</title>
  ${buildSymbolContent(cambodiaDetail, monoPalette)}
</svg>
`;

  // 4. Primary Horizontal Logo (Light Mode)
  const primaryLightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 68" width="320" height="68" role="img" aria-label="Khmer Map Book — សៀវភៅផែនទីខ្មែរ">
  <title>Khmer Map Book</title>
  <g transform="translate(2, 2)">
    ${buildSymbolContent(cambodiaDetail, lightPalette)}
  </g>
  <g transform="translate(76, 0)">
    <text x="0" y="34" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="22" font-weight="600" letter-spacing="-0.02em" fill="#192321">Khmer Map Book</text>
    <text x="0" y="53" font-family="'Noto Sans Khmer', sans-serif" font-size="13" font-weight="500" fill="#193C34" opacity="0.82">សៀវភៅផែនទីខ្មែរ</text>
  </g>
</svg>
`;

  // 5. Primary Horizontal Logo (Dark Mode)
  const primaryDarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 68" width="320" height="68" role="img" aria-label="Khmer Map Book — សៀវភៅផែនទីខ្មែរ">
  <title>Khmer Map Book</title>
  <g transform="translate(2, 2)">
    ${buildSymbolContent(cambodiaDetail, darkPalette)}
  </g>
  <g transform="translate(76, 0)">
    <text x="0" y="34" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="22" font-weight="600" letter-spacing="-0.02em" fill="#F7F5EF">Khmer Map Book</text>
    <text x="0" y="53" font-family="'Noto Sans Khmer', sans-serif" font-size="13" font-weight="500" fill="#C6AD8B">សៀវភៅផែនទីខ្មែរ</text>
  </g>
</svg>
`;

  // 6. Favicon SVG (crisp rounded forest-green badge with warm ivory book + sandstone Cambodia)
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect x="2" y="2" width="60" height="60" rx="14" fill="#193C34" />
  <g transform="translate(0, 1)">
    <path d="M 10 18 C 18 15.5, 25.5 16.5, 32 21 L 32 47 C 25.5 43.5, 18 43, 10 45.5 Z" fill="#F7F5EF" opacity="0.96" />
    <path d="M 54 18 C 46 15.5, 38.5 16.5, 32 21 L 32 47 C 38.5 43.5, 46 43, 54 45.5 Z" fill="#F7F5EF" opacity="0.96" />
    <path d="M 8 49.5 C 17 46.5, 25 46.5, 32 50.5 C 39 46.5, 47 46.5, 56 49.5" fill="none" stroke="#C6AD8B" stroke-width="2.5" stroke-linecap="round" />
    <line x1="32" y1="21" x2="32" y2="47" stroke="#A5824E" stroke-width="1.3" opacity="0.6" />
    <path d="${cambodiaFavicon}" fill="#193C34" stroke="#F7F5EF" stroke-width="1.1" stroke-linejoin="round" />
  </g>
</svg>
`;

  // 7. Social Sharing OG Card (1200x630 editorial atlas cover)
  const { d: cambodiaLarge } = ringToSvgPath(
    ring,
    { x: 715, y: 120, width: 415, height: 390 },
    0.04,
  );
  const ogCardSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#193C34" />
  <!-- Subtle topographic graticule lines -->
  <g stroke="#C6AD8B" stroke-opacity="0.12" stroke-width="1" fill="none">
    <line x1="0" y1="126" x2="1200" y2="126" />
    <line x1="0" y1="252" x2="1200" y2="252" />
    <line x1="0" y1="378" x2="1200" y2="378" />
    <line x1="0" y1="504" x2="1200" y2="504" />
    <line x1="240" y1="0" x2="240" y2="630" />
    <line x1="480" y1="0" x2="480" y2="630" />
    <line x1="720" y1="0" x2="720" y2="630" />
    <line x1="960" y1="0" x2="960" y2="630" />
  </g>
  <!-- Outer editorial border frame -->
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#C6AD8B" stroke-opacity="0.35" stroke-width="1.5" />
  <!-- Large accurate Cambodia silhouette on right -->
  <path d="${cambodiaLarge}" fill="#C6AD8B" fill-opacity="0.18" stroke="#C6AD8B" stroke-width="2.5" stroke-linejoin="round" />
  <!-- Symbol top-left -->
  <g transform="translate(88, 92) scale(1.45)">
    ${buildSymbolContent(cambodiaDetail, darkPalette)}
  </g>
  <!-- Editorial typography -->
  <text x="88" y="268" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="16" font-weight="600" letter-spacing="0.18em" fill="#C6AD8B">INTERACTIVE 3D DIGITAL ATLAS OF CAMBODIA</text>
  <text x="88" y="346" font-family="Georgia, 'Times New Roman', serif" font-size="66" font-weight="600" fill="#F7F5EF">Khmer Map Book</text>
  <text x="88" y="408" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="26" font-weight="400" fill="#C6AD8B">Every Place. Every Story.</text>
  <line x1="88" y1="452" x2="240" y2="452" stroke="#A5824E" stroke-width="2" />
  <text x="88" y="502" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="18" fill="#F7F5EF" fill-opacity="0.78">25 Provinces · 197 Districts · Ancient Temples · Real 3D Terrain · English &amp; Khmer</text>
  <text x="88" y="556" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="14" letter-spacing="0.06em" fill="#C6AD8B" fill-opacity="0.75">10.4°N – 14.7°N · 102.3°E – 107.6°E</text>
</svg>
`;

  await fs.writeFile(path.join(OUT_DIR, 'logo-symbol.svg'), symbolLightSvg);
  await fs.writeFile(path.join(OUT_DIR, 'logo-symbol-dark.svg'), symbolDarkSvg);
  await fs.writeFile(path.join(OUT_DIR, 'logo-monochrome.svg'), symbolMonoSvg);
  await fs.writeFile(path.join(OUT_DIR, 'logo-primary-light.svg'), primaryLightSvg);
  await fs.writeFile(path.join(OUT_DIR, 'logo-primary-dark.svg'), primaryDarkSvg);
  await fs.writeFile(path.join(OUT_DIR, 'favicon.svg'), faviconSvg);
  await fs.writeFile(path.join(OUT_DIR, 'og-card.svg'), ogCardSvg);

  // Also save Cambodia SVG path constant for React inline BrandLogo component
  await fs.mkdir('src/data/generated', { recursive: true });
  await fs.writeFile(
    'src/data/generated/brand-geometry.ts',
    `// Auto-generated from verified geoBoundaries Cambodia ADM0 boundary.\nexport const CAMBODIA_LOGO_PATH = '${cambodiaDetail}';\n`,
  );

  // Generate crisp PNG favicons, Apple Touch Icon, and OG card using Sharp
  const favBuf = Buffer.from(faviconSvg);
  await sharp(favBuf).resize(32, 32).png().toFile(path.join(OUT_DIR, 'favicon-32.png'));
  await sharp(favBuf).resize(192, 192).png().toFile(path.join(OUT_DIR, 'favicon-192.png'));
  await sharp(favBuf).resize(180, 180).png().toFile(path.join(OUT_DIR, 'apple-touch-icon.png'));
  await sharp(Buffer.from(ogCardSvg)).resize(1200, 630).png().toFile(path.join(OUT_DIR, 'og-card.png'));

  console.log('Generated all Khmer Map Book brand assets under public/brand/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
