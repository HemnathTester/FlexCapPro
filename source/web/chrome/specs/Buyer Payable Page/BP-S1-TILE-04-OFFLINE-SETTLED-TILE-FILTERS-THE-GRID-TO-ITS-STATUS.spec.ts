import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_005.
test("BP-S1-TILE-04-OFFLINE-SETTLED-TILE-FILTERS-THE-GRID-TO-ITS-STATUS Clicking the Offline Settled tile filters the grid so every row shown has the status PAID OFFLINE", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Offline Settled" }).first().click();
  await page.waitForTimeout(3000);
  const rows = await payRows(page);
  expect(rows.length).toBeGreaterThan(0);
  for (const r of rows) expect(["PAID OFFLINE"], r['Invoice Number'] + ' is ' + r['Payment Status']).toContain(r['Payment Status']);
});
