import { expect, test } from '@playwright/test';
import vercel from '../../vercel.json' with { type: 'json' };

test.use({ serviceWorkers: 'block' });

test('sitemap uses canonical routes and the browser updates localized metadata', async ({ page, request }) => {
  const origin = 'https://khmer-map-book.vercel.app';
  const xmlResponse = await request.get('/sitemap.xml');
  expect(xmlResponse.ok()).toBe(true);
  const xml = await xmlResponse.text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
  expect(urls.length).toBeGreaterThan(350);
  expect(new Set(urls).size).toBe(urls.length);
  expect(urls.filter((url) => url.startsWith(`${origin}/library/`)).length).toBe(56);
  expect(urls).toContain(`${origin}/museum/khmer-garuda-finial-12c`);
  expect(urls).not.toContain(`${origin}/quiz`);

  await page.goto('/museum?view=detail');
  await expect(page).toHaveTitle(/Digital Heritage Museum/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${origin}/museum`);
  await page.getByRole('group', { name: 'Language', exact: true }).getByRole('button', { name: 'ខ្មែរ' }).click();
  await expect(page).toHaveTitle(/សារមន្ទីរបេតិកភណ្ឌឌីជីថល/);

  await page.goto('/library/book-angkor-wat');
  await expect.poll(() => page.locator('#page-structured-data').textContent()).toContain('"@type":"Book"');
  await expect(page.getByRole('main')).toBeVisible();
  expect((await request.get('/brand/favicon-512.png')).ok()).toBe(true);
});

test('proposed Vercel CSP allows the atlas, map worker, and museum resources', async ({ page }) => {
  const policy = vercel.headers[0].headers.find(({ key }) => key === 'Content-Security-Policy')!.value;
  expect(policy).toBeTruthy();
  const violations: string[] = [];
  page.on('console', (message) => {
    if (/content security policy/i.test(message.text())) violations.push(message.text());
  });
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), 'Content-Security-Policy': policy ?? '' } });
  });
  await page.goto('/');
  await expect(page.locator('canvas.maplibregl-canvas')).toBeVisible();
  await page.goto('/museum/khmer-garuda-finial-12c');
  await expect(page.getByText(/Bronze Finial in the Form of Garuda/i).first()).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(violations).toEqual([]);
});
