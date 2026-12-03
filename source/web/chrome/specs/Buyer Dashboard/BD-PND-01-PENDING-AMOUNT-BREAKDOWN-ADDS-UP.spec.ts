import { test, expect, near, openDashboard, pendingCard } from './_support/dash';
// Manual: TC_BDASH_PEND_01.
test("BD-PND-01-PENDING-AMOUNT-BREAKDOWN-ADDS-UP In \"Pending Amount till Date\" Over Due + Within Due and Within Threshold + After Threshold each equal the Total", async ({ page }) => {
  const api = await openDashboard(page);
  const total = await pendingCard(page, 'Total');
  const over = await pendingCard(page, 'Over Due');
  const within = await pendingCard(page, 'Within Due');
  const wt = await pendingCard(page, 'Within Threshold');
  const at = await pendingCard(page, 'After Threshold');
  expect(near(over + within, total), 'Over Due + Within Due = Total').toBe(true);
  expect(near(wt + at, total), 'Within Threshold + After Threshold = Total').toBe(true);
  for (const v of [over, within, wt, at]) expect(v, 'no part is above the Total').toBeLessThanOrEqual(total + 0.011e6);
  const c = api.week.data.current.combined;
  expect(near(total, c.totalAmountPending), 'Total equals the service').toBe(true);
});
