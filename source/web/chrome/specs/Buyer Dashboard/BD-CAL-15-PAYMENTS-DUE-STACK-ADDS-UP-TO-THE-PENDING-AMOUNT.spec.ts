import { test, expect, parseAmount, abbr, sum, round2, openDashboard, openPayables, payTile } from './_support/dash';
// Manual: TC_CALC_STACKEDBAR_SUM_01.
test("BD-CAL-15-PAYMENTS-DUE-STACK-ADDS-UP-TO-THE-PENDING-AMOUNT All Payments Due categories add up to the Pending Amount tile of Payables (to the displayed precision)", async ({ page }) => {
  const api = await openDashboard(page);
  const all = Object.values<any>(api.due.data).map((s) => s['2026']?.AllQuarters).filter(Boolean);
  const total = sum(all.map((x) => x.overDue + x.pending));
  const pay = await openPayables(page);
  expect(await payTile(page, 'Pending Amount')).toBeCloseTo(parseAmount(abbr(total)), 0);
  expect(round2(total), 'exact total of the chart vs the sum of the grid').toBe(round2(sum(pay.invoices.map((i) => i.pendingAmount))));
});
