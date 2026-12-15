import { expect, test } from '@playwright/test';

const MAP_CHUNK_RE = /(vendor-map|maplibre)/i;
const THREE_CHUNK_RE = /(vendor-three|OrbitControls|HeritageModelViewer|PanoramaViewer)/i;
const CHARTS_CHUNK_RE = /(vendor-charts|generateCategoricalChart|ProvinceComparisonPanel|ElevationProfileChart)/i;
// Distinguish the ~37 KB Fuse search corpus chunk (which imports admin-hierarchy/stories/historical-figures)
// from lucide-react's 340-byte Search icon chunk.
const SEARCH_CORPUS_DEPENDENCY_RE = /(admin-hierarchy|historical-figures|stories)-[A-Za-z0-9_-]+\.js$/;

test.describe('Stage H1 — Route & Feature Code-Splitting Regression Suite', () => {
  test('Digital Library loads cleanly without downloading MapLibre, Three.js, Recharts, or search corpus', async ({
    page,
  }) => {
    const jsUrls: string[] = [];
    const consoleErrors: string[] = [];

    page.on('response', (res) => {
      const url = res.url();
      if (url.includes('/assets/') && url.endsWith('.js') && res.status() === 200) {
        jsUrls.push(url);
      }
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/library', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    expect(jsUrls.some((u) => MAP_CHUNK_RE.test(u))).toBe(false);
    expect(jsUrls.some((u) => THREE_CHUNK_RE.test(u))).toBe(false);
    expect(jsUrls.some((u) => CHARTS_CHUNK_RE.test(u))).toBe(false);
    expect(jsUrls.some((u) => SEARCH_CORPUS_DEPENDENCY_RE.test(u))).toBe(false);

    // Measure actual compressed JS transfer via PerformanceResourceTiming
    const jsTransferBytes = await page.evaluate(() => {
      const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      return entries
        .filter((e) => e.name.includes('/assets/') && e.name.endsWith('.js'))
        .reduce((sum, e) => sum + e.transferSize, 0);
    });
    // Must stay far below the 1.22 MiB pre-H1 baseline
    expect(jsTransferBytes).toBeLessThan(280 * 1024);

    // Verify lazy tabs inside Digital Library load cleanly on demand
    await page.getByRole('tab', { name: /Relationship Graph/i }).click();
    await expect(page.getByText(/Historical Relationship Graph/i).first()).toBeVisible();

    await page.getByRole('tab', { name: /Ancient Inscriptions/i }).click();
    await expect(page.getByText(/K\.557/i).first()).toBeVisible();

    await page.getByRole('tab', { name: /Research Sources/i }).click();
    await expect(page.getByText(/National Institute of Statistics/i).first()).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });

  test('Homepage defers Three.js, Recharts, and search corpus until those features are actually used', async ({
    page,
  }) => {
    const jsUrls: string[] = [];
    const consoleErrors: string[] = [];

    page.on('response', (res) => {
      const url = res.url();
      if (url.includes('/assets/') && url.endsWith('.js') && res.status() === 200) {
        jsUrls.push(url);
      }
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.getByText('Kingdom of Cambodia').first()).toBeVisible();

    // Heavy unrelated feature bundles must NOT be loaded on cold homepage
    expect(jsUrls.some((u) => THREE_CHUNK_RE.test(u))).toBe(false);
    expect(jsUrls.some((u) => CHARTS_CHUNK_RE.test(u))).toBe(false);
    expect(jsUrls.some((u) => SEARCH_CORPUS_DEPENDENCY_RE.test(u))).toBe(false);

    // Focusing & typing into Global Search dynamically loads the search index and returns results
    const searchInput = page.getByRole('combobox', { name: /Search provinces/i });
    await searchInput.click();
    await searchInput.fill('Angkor Wat');
    await expect(page.getByRole('option', { name: /Angkor Wat/i }).first()).toBeVisible();
    expect(jsUrls.some((u) => SEARCH_CORPUS_DEPENDENCY_RE.test(u))).toBe(true);

    // Opening Compare tab dynamically loads Recharts charts
    await page.goto('/compare', { waitUntil: 'networkidle' });
    await expect(page.locator('.recharts-wrapper').first()).toBeVisible();
    expect(jsUrls.some((u) => CHARTS_CHUNK_RE.test(u))).toBe(true);

    // Opening 3D Heritage Museum artifact dynamically loads Three.js viewer
    await page.goto('/museum/khmer-garuda-finial-12c', { waitUntil: 'networkidle' });
    await expect(page.getByText(/Bronze Finial in the Form of Garuda/i).first()).toBeVisible();
    expect(jsUrls.some((u) => THREE_CHUNK_RE.test(u))).toBe(true);

    expect(consoleErrors).toEqual([]);
  });
});
