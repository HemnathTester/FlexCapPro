import { test, expect, openSuppliers } from './_support/supplier';
// Manual: TC-FUNC-006.
test("AS-CRIT-01-STATUS-CRITERIA-LINK-OPENS-THE-HEALTH-CRITERIA-POPUP The Status Criteria Reference link opens the Health Criteria Reference pop-up", async ({ page }) => {
  await openSuppliers(page);
  await page.getByText('Click here to know the Status Criteria Reference').click();
  await expect(page.locator('.modal-title', { hasText: 'Health Criteria Reference' })).toBeVisible();
  await expect(page.locator('.criteria-table')).toBeVisible();
});
