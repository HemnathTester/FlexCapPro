import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_003.
test("BP-S1-TILE-02-COUNT-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO The number on the Settled tile equals the number of rows the grid shows after the tile is clicked @known-defect", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Invoices Settled" }).first().click();
  await page.waitForTimeout(3000);
  const tile = parseAmount((await page.locator('.custom-metric-card').filter({ hasText: "Invoices Settled" }).first().innerText()).replace("Invoices Settled", '').trim());
  expect((await payShowing(page)).total, 'the tile says ' + tile).toBe(tile);
});
