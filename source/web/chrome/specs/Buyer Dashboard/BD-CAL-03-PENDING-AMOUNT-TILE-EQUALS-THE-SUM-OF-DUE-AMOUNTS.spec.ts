import { test, expect, parseAmount, abbr, sum, openPayables, payTile } from './_support/dash';
// Manual: TC_CALC_TILE_PENDING_01.
test("BD-CAL-03-PENDING-AMOUNT-TILE-EQUALS-THE-SUM-OF-DUE-AMOUNTS The Pending Amount tile equals the sum of the Due Amount column (to the displayed precision)", async ({ page }) => {
  const pay = await openPayables(page);
  const total = sum(pay.invoices.map((i) => i.pendingAmount));
  expect(await payTile(page, 'Pending Amount')).toBeCloseTo(parseAmount(abbr(total)), 0);
});
