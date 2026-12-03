import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_005.
test("BP-S1-TILE-04-COUNT-OFFLINE-SETTLED-TILE-NUMBER-EQUALS-THE-ROWS-IT-FILTERS-TO The number on the Offline Settled tile equals the number of rows the grid shows after the tile is clicked", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Offline Settled" }).first().click();
  await page.waitForTimeout(3000);
  const tile = parseAmount((await page.locator('.custom-metric-card').filter({ hasText: "Offline Settled" }).first().innerText()).replace("Offline Settled", '').trim());
  expect((await payShowing(page)).total, 'the tile says ' + tile).toBe(tile);
});
