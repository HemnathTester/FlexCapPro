import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_062.
test("BP-S4-UPL-01-UPLOAD-ENTRY-IS-IN-THE-SIDE-MENU-OF-EVERY-PAYABLES-VIEW Pay Invoices in Bulk is in the side menu on Payables whatever tile is chosen and on the upload page itself", async ({ page }) => {
  await openPayables(page);
  const entry = page.locator('aside a, nav a').filter({ hasText: 'Pay Invoices in Bulk' }).first();
  await expect(entry).toBeVisible();
  for (const label of ['Invoices Settled', 'Outstanding Invoices', 'Overdue Invoices']) {
    await page.locator('.custom-metric-card').filter({ hasText: label }).first().click();
    await page.waitForTimeout(1200);
    await expect(entry, 'after ' + label).toBeVisible();
  }
  await entry.click();
  await expect(page).toHaveURL(/uploadFile/);
  await expect(page.locator('aside a, nav a').filter({ hasText: 'Pay Invoices in Bulk' }).first()).toBeVisible();
});
