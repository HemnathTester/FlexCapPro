import { test, expect, sum, round2, openDashboard, chartDrawn } from './_support/dash';
// Manual: TC_BREJ_BAR_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. The chart is filtered to the status PENDING, so it is compared with the PENDING overdue total, not with the withdrawn/rejected donut.
test("BD-REJ-04-DAYS-OVERDUE-BUCKETS-ADD-UP The four Days Overdue buckets (1-30, 31-60, 61-90, 91+) add up to the overdue pending total", async ({ page }) => {
  const api = await openDashboard(page);
  const b = api.aging.data;
  expect(Object.keys(b)).toEqual(['1-30', '31-60', '61-90', '91+']);
  const total = round2(sum(Object.values<any>(b).map((x) => x.totalAmount)));
  const due = api.due.data.PENDING['2026'].AllQuarters.overDue;
  expect(total, 'buckets add up to the PENDING overdue total of the Payments Due chart').toBe(round2(due));
  expect(await chartDrawn(page, 'invoiceAgingByDays')).toBe(true);
});
