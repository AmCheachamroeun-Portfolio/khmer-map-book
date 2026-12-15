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
    const searchInput = page.getByRole('combobox', { name: /Search provinces/i });
    await searchInput.fill('Angkor Wat');
    await page.getByRole('option', { name: /Angkor Wat/i }).first().click();

    await expect(page).toHaveURL(/\/landmark\/angkor-wat/);
    await expect(page.getByRole('heading', { name: 'Angkor Wat' }).first()).toBeVisible();
    await expect(page.getByText('Suryavarman II').first()).toBeVisible();
    // Verify Architecture Explorer & Then-and-Now Comparison are mounted
    await expect(page.getByText(/Architectural Anatomy of Angkor Wat/i).first()).toBeVisible();
    await expect(page.getByText(/Angkor Wat Western Facade/i).first()).toBeVisible();

    // Switch to Khmer localization
    const langGroup = page.getByRole('group', { name: 'Language', exact: true });
    await langGroup.getByRole('button', { name: 'ខ្មែរ', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'km');
    await expect(page.getByRole('heading', { name: 'ប្រាសាទអង្គរវត្ត' }).first()).toBeVisible();

    // Switch back to English, toggle Dark theme, and open Map Book reading edition
    await langGroup.getByRole('button', { name: 'EN', exact: true }).click();
    await page.getByRole('button', { name: /Theme:/i }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await page.getByRole('button', { name: /Read in Map Book/i }).first().click();
    await expect(page).toHaveURL(/\/book\/landmark\/angkor-wat/);
    await expect(page.getByRole('heading', { name: 'Angkor Wat', exact: true })).toBeVisible();
  });

  test('supports Story Maps, Guided Tours, Discover, Digital Museum, Glossary, Quiz, Tools & Mobile', async ({
    page,
  }) => {
    await page.goto('/stories');
    await expect(page.getByText(/Story Maps/i).first()).toBeVisible();

    await page.goto('/stories/rise-and-legacy-of-angkor');
    await expect(page.getByText(/Rise and Legacy of Angkor/i).first()).toBeVisible();

    await page.goto('/tours');
    await expect(page.getByText(/Guided/i).first()).toBeVisible();

    await page.goto('/discover');
    await expect(page.getByText(/Curated/i).first()).toBeVisible();

    await page.goto('/quiz');
    await expect(page.getByText(/Quiz/i).first()).toBeVisible();

    await page.goto('/museum');
    await expect(page.getByRole('heading', { name: /Digital Heritage Museum/i })).toBeVisible();

    await page.goto('/glossary');
    await expect(
      page.getByRole('heading', { name: /Khmer Architectural & Atlas Encyclopedia/i }),
    ).toBeVisible();

    await page.goto('/tools');
    await expect(page.getByRole('tab', { name: /Route Plan/i }).first()).toBeVisible();

    await page.goto('/compare');
    await expect(page.getByRole('heading', { name: /Province Comparison/i }).first()).toBeVisible();

    await page.goto('/timeline');
    await expect(page.getByRole('heading', { name: /Historical Time Machine/i }).first()).toBeVisible();

    await page.goto('/collections');
    await expect(page.getByRole('heading', { name: /Favorites & Personal Collections/i }).first()).toBeVisible();
    await expect(page.getByText(/Offline Reading Cache/i).first()).toBeVisible();
    await expect(page.getByText(/Portable JSON Backup/i).first()).toBeVisible();

    // Mobile responsive viewport check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/province/kampot');
    await expect(page.getByLabel('Mobile navigation')).toBeVisible();
    await expect(page.getByLabel('Mobile place details sheet')).toBeVisible();
  });

  test('passes axe-core WCAG accessibility checks on primary & new routes', async ({ page }) => {
    for (const route of [
      '/',
      '/province/siem-reap',
      '/stories',
      '/museum',
      '/glossary',
      '/book/province/siem-reap',
    ]) {
      await page.goto(route);
      await page.waitForLoadState('domcontentloaded');
      await page.waitForTimeout(350);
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
