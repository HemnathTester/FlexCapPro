import { test, expect, openSuppliers } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-CRIT-03-CRITERIA-POPUP-CLOSES The Health Criteria Reference pop-up can be closed", async ({ page }) => {
  await openSuppliers(page);
  await page.getByText('Click here to know the Status Criteria Reference').click();
  await expect(page.locator('.modal-title', { hasText: 'Health Criteria Reference' })).toBeVisible();
  const x = page.locator('.modal-header button, .modal-header .btn-close, .modal-header [class*=close]').first();
  if (await x.count()) await x.click();
  else await page.keyboard.press('Escape');
  await expect(page.locator('.modal-title', { hasText: 'Health Criteria Reference' })).toHaveCount(0);
});
