import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Khmer Map Book — End-to-End & Accessibility Suite', () => {
  test('opens map-first experience, searches Angkor Wat, switches Khmer/Dark, and opens Map Book', async ({
    page,
  }) => {
    await page.goto('/');

    // Map-first desktop shell
    await expect(page.getByText('Khmer Map Book').first()).toBeVisible();
    await expect(page.getByText('Kingdom of Cambodia').first()).toBeVisible();

    // Global search for Angkor Wat
    const searchInput = page.getByRole('combobox');
    await searchInput.fill('Angkor Wat');
    await page.getByRole('option', { name: /Angkor Wat/i }).first().click();

    await expect(page).toHaveURL(/\/landmark\/angkor-wat/);
    await expect(page.getByRole('heading', { name: 'Angkor Wat' }).first()).toBeVisible();
    await expect(page.getByText('Suryavarman II').first()).toBeVisible();

    // Switch to Khmer localization
    await page.getByRole('button', { name: 'ខ្មែរ' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'km');
    await expect(page.getByRole('heading', { name: 'ប្រាសាទអង្គរវត្ត' }).first()).toBeVisible();

    // Switch back to English, toggle Dark theme, and open Map Book reading edition
    await page.getByRole('button', { name: 'EN', exact: true }).click();
    await page.getByRole('button', { name: /Theme:/i }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await page.getByRole('button', { name: /Read in Map Book/i }).first().click();
    await expect(page).toHaveURL(/\/book\/landmark\/angkor-wat/);
    await expect(page.getByRole('heading', { name: 'Angkor Wat' })).toBeVisible();
  });

  test('supports Province Comparison, Historical Timeline, Collections, and Mobile Sheet', async ({
    page,
  }) => {
    await page.goto('/compare');
    await expect(page.getByRole('heading', { name: /Province Comparison/i }).first()).toBeVisible();

    await page.goto('/timeline');
    await expect(page.getByRole('heading', { name: /Historical Timeline/i }).first()).toBeVisible();

    await page.goto('/collections');
    await expect(page.getByRole('heading', { name: /Favorites & Personal Collections/i }).first()).toBeVisible();

    // Mobile responsive viewport check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/province/kampot');
    await expect(page.getByLabel('Mobile navigation')).toBeVisible();
    await expect(page.getByLabel('Mobile place details sheet')).toBeVisible();
  });

  test('passes axe-core WCAG accessibility checks on primary routes', async ({ page }) => {
    for (const route of ['/', '/province/siem-reap', '/book/province/siem-reap']) {
      await page.goto(route);
      await page.waitForLoadState('domcontentloaded');
      const results = await new AxeBuilder({ page })
        .exclude('.maplibregl-canvas-container')
        .analyze();
      const critical = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      expect(critical, `Accessibility violations on ${route}: ${JSON.stringify(critical)}`).toEqual(
        [],
      );
    }
  });
});
