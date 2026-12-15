import { expect, test } from '@playwright/test';

test('global search works on standalone pages and follows visible rank with the keyboard', async ({ page }) => {
  for (const route of ['/library', '/listen', '/museum', '/glossary']) {
    await page.goto(route);
    await expect(page.getByRole('combobox', { name: /search provinces/i })).toBeVisible();
  }
  const search = page.getByRole('combobox', { name: /search provinces/i });
  await search.fill('Angkor');
  const first = page.getByRole('option').first();
  await expect(first).toContainText('Angkor Wat');
  await search.press('ArrowDown');
  await expect(first).toHaveAttribute('aria-selected', 'true');
  const firstId = await first.getAttribute('id');
  await expect(search).toHaveAttribute('aria-activedescendant', firstId!);
  await search.press('ArrowDown');
  await expect(page.getByRole('option').nth(1)).toHaveAttribute('aria-selected', 'true');
  await search.press('ArrowUp');
  await search.press('Enter');
  await expect(page).toHaveURL(/\/landmark\/angkor-wat$/);
  const mapLabels = page.getByRole('group', { name: 'Map label language' });
  await page.getByRole('group', { name: 'Language', exact: true }).getByRole('button', { name: 'ខ្មែរ' }).click();
  await expect(page.getByRole('group', { name: 'ភាសាឈ្មោះលើផែនទី' }).getByRole('button', { name: 'ខ្មែរ', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('group', { name: 'Language', exact: true }).getByRole('button', { name: 'EN' }).click();
  await expect(mapLabels.getByRole('button', { name: 'EN', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await search.fill('អង្គរ\u200bវត្ត');
  await expect(first).toContainText('អង្គរវត្ត');
  await search.press('Escape');
  await expect(page.getByRole('listbox')).toBeHidden();
  await expect(search).toBeFocused();
});
