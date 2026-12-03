import { test, expect, openDashboard } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-E2E-01-DASHBOARD-TO-PAYABLES-BULK-UPLOAD-AND-BACK From the Dashboard open Pay invoices, Pay Invoices in Bulk, go Back to Payables and return to the Dashboard", async ({ page }) => {
  await openDashboard(page);
  await page.locator('a[href="/freightForwarders/payables"]').first().click();
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 30000 });
  await page.locator('aside a, nav a').filter({ hasText: 'Pay Invoices in Bulk' }).first().click();
  await expect(page.getByText('Upload Payment File')).toBeVisible();
  await page.getByRole('button', { name: 'Back to Payables' }).click();
  await expect(page).toHaveURL(/payables/);
  await page.locator('a[href="/freightForwarders/dashboard"]').first().click();
  await expect(page.locator('#statistics table.stats-table')).toBeVisible({ timeout: 30000 });
});
