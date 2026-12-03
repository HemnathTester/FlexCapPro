import { test, expect, openDashboard, section, chartDrawn } from './_support/dash';
// Manual: TC_BAGE_BAR_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. The legibility of the axis labels (0.01M ... 100.0M) cannot be read from a canvas; check by eye.
test("BD-AGE-05-AGING-BAR-CHART-IS-DRAWN-FOR-LARGE-VALUES The aging bar chart is drawn for a bucket of tens of millions", async ({ page }) => {
  const api = await openDashboard(page);
  const biggest = Math.max(...Object.values<any>(api.aging.data).map((x) => x.totalAmount));
  expect(biggest, 'the account has a bucket over 10 million').toBeGreaterThan(10e6);
  expect(await chartDrawn(page, 'invoiceAgingByDays')).toBe(true);
  const box = await section(page, 'invoiceAgingByDays').locator('canvas').first().boundingBox();
  expect(box!.width).toBeGreaterThan(200);
});
