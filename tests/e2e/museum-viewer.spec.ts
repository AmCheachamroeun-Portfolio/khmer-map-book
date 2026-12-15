import { expect, test } from '@playwright/test';

test('3D annotations survive repeated toggles and client-side museum navigation', async ({ page }) => {
  const portalErrors: string[] = [];
  page.on('pageerror', (error) => {
    if (error.name === 'NotFoundError' || /removeChild/.test(error.message)) portalErrors.push(error.stack ?? error.message);
  });
  const path = '/museum/khmer-garuda-finial-12c';
  await page.goto(path);
  const toggle = page.getByRole('button', { name: 'Annotations', exact: true });
  for (let attempt = 0; attempt < 2; attempt++) {
    await expect(page.locator('canvas')).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await page.getByRole('button', { name: 'Back to All Exhibitions' }).click();
    await expect(page).toHaveURL('/museum');
    await page.locator(`a[href="${path}"]`).click();
  }
  expect(portalErrors).toEqual([]);
});
