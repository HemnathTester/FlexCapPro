import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_006.
test("BP-S1-TILE-05-COUNT-OUTSTANDING-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO The number on the Outstanding Invoices tile equals the number of rows the grid shows after the tile is clicked @known-defect", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const tile = parseAmount((await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().innerText()).replace("Outstanding Invoices", '').trim());
  expect((await payShowing(page)).total, 'the tile says ' + tile).toBe(tile);
});
