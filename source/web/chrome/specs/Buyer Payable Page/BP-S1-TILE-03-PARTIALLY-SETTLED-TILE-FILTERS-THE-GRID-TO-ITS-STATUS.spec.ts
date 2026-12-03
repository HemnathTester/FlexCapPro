import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_004.
test("BP-S1-TILE-03-PARTIALLY-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS Clicking the Partially Settled tile filters the grid so every row shown has the status PARTIALLY PAID", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Partially Settled" }).first().click();
  await page.waitForTimeout(3000);
  const rows = await payRows(page);
  expect(rows.length).toBeGreaterThan(0);
  for (const r of rows) expect(["PARTIALLY PAID"], r['Invoice Number'] + ' is ' + r['Payment Status']).toContain(r['Payment Status']);
});
