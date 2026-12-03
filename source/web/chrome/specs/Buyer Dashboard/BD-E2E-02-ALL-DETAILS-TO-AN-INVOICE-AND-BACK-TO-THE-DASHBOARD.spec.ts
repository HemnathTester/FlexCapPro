import { test, expect, openDashboard, section, payFilter, payRows } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-E2E-02-ALL-DETAILS-TO-AN-INVOICE-AND-BACK-TO-THE-DASHBOARD From Invoice Settled use All Details, find an invoice in Payables and return to the Dashboard @known-defect", async ({ page }) => {
  await openDashboard(page);
  await section(page, 'invoiceSettled').getByText('All Details').click();
  await expect(page).toHaveURL(/payables/, { timeout: 20000 });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 30000 });
  await payFilter(page).fill('Invoicee_0025');
  await page.waitForTimeout(2000);
  expect((await payRows(page)).map((r) => r['Invoice Number'].toLowerCase())).toEqual(['invoicee_0025']);
  await page.locator('a[href="/freightForwarders/dashboard"]').first().click();
  await expect(page.locator('#statistics table.stats-table')).toBeVisible({ timeout: 30000 });
});
