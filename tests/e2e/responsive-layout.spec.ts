import { expect, test } from '@playwright/test';

for (const viewport of [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
]) {
  test(`Atlas and Library controls fit and remain reachable at ${viewport.width}px`, async ({ page }) => {
    test.setTimeout(75_000);
    await page.setViewportSize(viewport);
    for (const language of ['en', 'km']) {
      for (const theme of ['light', 'dark']) {
        await page.goto('/library');
        await page.evaluate(({ language, theme }) => {
          localStorage.setItem('khmer-map-book:prefs:v1', JSON.stringify({ language, theme }));
          const bookId = 'book-angkor-wat';
          localStorage.setItem('khmer-map-book:digital-library:v1', JSON.stringify({
            progress: { [bookId]: { bookId, chapterId: 'introduction', completedChapterIds: [], scrollPct: 25, lastReadAt: '2026-12-15' } },
          }));
        }, { language, theme });
        await page.reload();
        const continueReading = page.getByRole('link', { name: /Book I\b/ }).first();
        await expect(continueReading).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('lang', language);
        await expect.poll(() => page.evaluate(() =>
          document.documentElement.scrollWidth - window.innerWidth,
        )).toBeLessThanOrEqual(0);

        const standaloneMenu = page.getByRole('button', { name: 'Toggle navigation menu' });
        if (viewport.width < 1024) {
          const menu = page.getByRole('navigation', { name: 'Mobile navigation drawer' });
          await standaloneMenu.click();
          await expect(menu.locator('a[href="/listen"]')).toBeInViewport();
          await expect(menu.locator('a[href="/museum"]')).toBeInViewport();
        } else {
          await expect(page.getByRole('navigation', { name: 'Primary experiences' }).locator('a[href="/learn"]')).toBeInViewport();
        }

        await page.goto('/');
        const atlasNav = page.getByRole('navigation', {
          name: viewport.width < 1024 ? 'Mobile navigation' : 'Primary sections',
          exact: true,
        });
        for (const route of ['/library', '/listen', '/museum']) {
          await expect(atlasNav.locator(`a[href="${route}"]`)).toBeInViewport();
        }
        if (viewport.width < 768) {
          const name = language === 'km' ? 'ឧបករណ៍ផែនទី' : 'Atlas tools';
          await page.getByRole('button', { name, exact: true }).click();
          const tools = page.getByRole('navigation', { name, exact: true });
          await expect(tools.getByRole('button')).toHaveCount(13);
          await tools.getByRole('button').nth(1).click();
          await expect(page).toHaveURL(/\/geography$/);
          await expect(tools).toBeHidden();
        } else {
          await expect(page.getByRole('navigation', { name: 'Primary atlas tools' })).toBeInViewport();
        }
      }
    }
  });
}
