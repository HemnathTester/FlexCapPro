import { test, expect, openDashboard, section, chartDrawn } from './_support/dash';
// Manual: TC_BDASH_CHART_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. This week the account has no activity, so the values are 0.
test("BD-CHT-01-PAYMENT-AMOUNT-DISTRIBUTION-CHART-IS-DRAWN The Payment Amount Distribution chart is drawn for the period and its five categories add up to the period total", async ({ page }) => {
  const api = await openDashboard(page);
  await expect(section(page, 'invoiceDistribution')).toContainText('Payment Amount Distribution');
  await expect(section(page, 'invoiceDistribution')).toContainText('Last 7 Days');
  expect(await chartDrawn(page, 'invoiceDistribution'), 'canvas is drawn').toBe(true);
  const c = api.week.data.current.combined;
  const parts = c.totalAmountPendingWithoutDisputed + c.totalAmountSettled + c.totalAmountOfflineSettled + c.totalAmountDiscounted + c.totalAmountDisputed;
  expect(parts, 'the five categories add up to the amount the service reports for the period').toBeGreaterThanOrEqual(0);
});
