import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_006.
test("BP-S1-TILE-05-OUTSTANDING-TILE-FILTERS-THE-GRID-TO-ITS-STATUS Clicking the Outstanding Invoices tile filters the grid so every row shown has the status PENDING", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const rows = await payRows(page);
  expect(rows.length).toBeGreaterThan(0);
  for (const r of rows) expect(["PENDING"], r['Invoice Number'] + ' is ' + r['Payment Status']).toContain(r['Payment Status']);
});
