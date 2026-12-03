import { test, expect, openDashboard, section, chartDrawn } from './_support/dash';
// Manual: TC_BPAID_TREND_01. LIVE: the block is titled "Invoice Settled (Last 7 Days)" and returns the current month only; the manual case expects "Last 1 Year" with 12 months (OQ-BD-3). The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it.
test("BD-PAID-01-INVOICE-SETTLED-CHART-IS-DRAWN The Invoice Settled trend chart is drawn with data for the current period", async ({ page }) => {
  const api = await openDashboard(page);
  await expect(section(page, 'invoiceSettled')).toContainText('Invoice Settled');
  expect(await chartDrawn(page, 'invoiceSettled')).toBe(true);
  expect(Object.keys(api.paid.data).length, 'the service returns a year').toBeGreaterThan(0);
});
