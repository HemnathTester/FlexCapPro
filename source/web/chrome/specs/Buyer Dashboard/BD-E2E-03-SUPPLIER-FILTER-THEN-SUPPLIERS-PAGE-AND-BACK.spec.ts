import { test, expect, BIG, openDashboard, pick } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-E2E-03-SUPPLIER-FILTER-THEN-SUPPLIERS-PAGE-AND-BACK Choose a supplier in the Invoice Aging block, open the Suppliers page for it and return to the Dashboard", async ({ page }) => {
  await openDashboard(page);
  await pick(page, 'invoiceAgingByDays', 'ALL SUPPLIERS', BIG);
  await page.locator('a[href="/freightForwarders/clients"]').first().click();
  await expect(page.locator('tr.supplier-row').first()).toBeVisible({ timeout: 30000 });
  await expect(page.locator('tr.supplier-row').filter({ hasText: BIG })).toHaveCount(1);
  await page.locator('a[href="/freightForwarders/dashboard"]').first().click();
  await expect(page.locator('#statistics table.stats-table')).toBeVisible({ timeout: 30000 });
});
