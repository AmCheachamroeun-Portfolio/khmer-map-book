import { expect, test } from '@playwright/test';

test('a saved book opens unvisited chapters offline in both languages and keeps reading state', async ({ page, context }) => {
  const root = '/library/book-angkor-wat';
  const firstChapter = `${root}/aw-origins-and-suryavarman-ii`;
  const otherChapter = `${root}/aw-quarries-canals-engineering`;
  await page.goto(firstChapter);
  await expect(page.getByRole('main')).toBeVisible();
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

  const bookmark = page.getByRole('button', { name: 'Bookmark chapter', exact: true });
  await bookmark.click();
  await expect(bookmark).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Download book for offline reading' }).click();
  await expect(page.getByRole('button', { name: 'Remove offline copy' })).toBeVisible();

  await context.setOffline(true);
  await page.goto(otherChapter);
  await expect(page).toHaveTitle(/quarr/i);
  await expect(page.getByRole('main')).toBeVisible();
  await page.getByRole('group', { name: 'Language', exact: true }).getByRole('button', { name: 'ខ្មែរ' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'km');
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toContainText(/[\u1780-\u17ff]/);
  await page.goto(firstChapter);
  await expect(page.getByRole('button', { name: 'ចំណាំជំពូក', exact: true })).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('button', { name: 'លុបច្បាប់ចម្លងក្រៅបណ្ដាញ' }).click();
  await expect(page.getByRole('button', { name: 'ទាញយកសៀវភៅសម្រាប់អានក្រៅបណ្ដាញ' })).toBeVisible();
  expect(await page.evaluate(async (path) => Boolean(await (await caches.open('khmer-map-book-library-v1')).match(path)), root)).toBe(false);
});
