import { test, expect, parseAmount, abbr, sum, round2, openPayables, payTile } from './_support/dash';
// Manual: TC_CALC_TILE_RECEIVED_01.
test("BD-CAL-04-AMOUNT-RECEIVED-TILE-EQUALS-THE-SUM-OF-SETTLED-AMOUNTS The Amount Received tile equals the sum of the Settled Amount column", async ({ page }) => {
  const pay = await openPayables(page);
  const total = sum(pay.invoices.map((i) => i.paidAmount));
  expect(await payTile(page, 'Amount Received')).toBeCloseTo(parseAmount(abbr(total)), 0);
  expect(round2(total), 'exact').toBe(round2(pay.summary.totalAmountPaid));
});
