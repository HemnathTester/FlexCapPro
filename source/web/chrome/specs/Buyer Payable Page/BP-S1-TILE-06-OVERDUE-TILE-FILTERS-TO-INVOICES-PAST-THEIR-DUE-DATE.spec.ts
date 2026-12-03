import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_007.
test("BP-S1-TILE-06-OVERDUE-TILE-FILTERS-TO-INVOICES-PAST-THEIR-DUE-DATE Clicking the Overdue Invoices tile shows only invoices that are not settled and whose Invoice Due Date is before today", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Overdue Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const rows = await payRows(page);
  expect(rows.length).toBeGreaterThan(0);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  for (const r of rows) {
    expect(['PENDING', 'PARTIALLY PAID'], r['Invoice Number']).toContain(r['Payment Status']);
    expect(new Date(r['Invoice Due Date'].replace(/-/g, ' ')).getTime(), r['Invoice Number'] + ' is due ' + r['Invoice Due Date']).toBeLessThan(today.getTime());
  }
});
