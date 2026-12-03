import { test, expect, round2, openDashboard } from './_support/dash';
// Manual: TC_CALC_BARCHART_SUM_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. This week the account raised nothing, so both sides are 0; the base total of the manual case (new + prior outstanding) is for the BA to confirm.
test("BD-CAL-14-AMOUNT-DISTRIBUTION-CATEGORIES-ADD-UP The five Payment Amount Distribution categories add up to the amount raised in the period", async ({ page }) => {
  const api = await openDashboard(page);
  const c = api.week.data.current.raisedInRange;
  const parts = c.totalAmountPendingWithoutDisputed + c.totalAmountSettled + c.totalAmountOfflineSettled + c.totalAmountDiscounted + c.totalAmountDisputed;
  expect(round2(parts)).toBe(round2(c.totalAmountRaised));
});
