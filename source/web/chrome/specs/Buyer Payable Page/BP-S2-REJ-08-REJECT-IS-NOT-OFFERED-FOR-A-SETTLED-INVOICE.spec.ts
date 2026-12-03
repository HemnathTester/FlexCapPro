import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_028.
test("BP-S2-REJ-08-REJECT-IS-NOT-OFFERED-FOR-A-SETTLED-INVOICE Ticking a PAID invoice does not offer INVOICE REJECT (only Pending invoices can be rejected) @known-defect", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Invoices Settled' }).first().click();
  await page.waitForTimeout(3000);
  const row = (await payRows(page))[0];
  expect(row['Payment Status']).toBe('PAID');
  await page.locator('table tbody input[type=checkbox]').first().check();
  await page.waitForTimeout(1500);
  const offered = await page.locator('button', { hasText: 'INVOICE REJECT' }).first().isEnabled().catch(() => false);
  expect(offered, 'INVOICE REJECT must not be available for ' + row['Invoice Number'] + ' (PAID)').toBe(false);
});
