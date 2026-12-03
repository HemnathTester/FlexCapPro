import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_003.
test("BP-S1-TILE-02-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS Clicking the Settled tile filters the grid so every row shown has the status PAID or PAID OFFLINE", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Invoices Settled" }).first().click();
  await page.waitForTimeout(3000);
  const rows = await payRows(page);
  expect(rows.length).toBeGreaterThan(0);
  for (const r of rows) expect(["PAID","PAID OFFLINE"], r['Invoice Number'] + ' is ' + r['Payment Status']).toContain(r['Payment Status']);
});
