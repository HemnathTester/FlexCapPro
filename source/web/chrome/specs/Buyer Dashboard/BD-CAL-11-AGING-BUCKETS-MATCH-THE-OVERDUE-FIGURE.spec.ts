import { test, expect, abbr, near, sum, openDashboard, pendingCard } from './_support/dash';
// Manual: TC_CALC_AGING_SUM_01. At the displayed precision (0.01 M) the two agree; the raw figures differ by 2,090.00 because the chart counts only PENDING invoices (OQ-BD-7).
test("BD-CAL-11-AGING-BUCKETS-MATCH-THE-OVERDUE-FIGURE The aging buckets add up to the \"Over Due\" amount of Pending Amount till Date (to the displayed precision)", async ({ page }) => {
  const api = await openDashboard(page);
  const total = sum(Object.values<any>(api.aging.data).map((x) => x.totalAmount));
  expect(near(total, await pendingCard(page, 'Over Due')), 'buckets ' + abbr(total) + ' vs Over Due ' + abbr(await pendingCard(page, 'Over Due'))).toBe(true);
});
