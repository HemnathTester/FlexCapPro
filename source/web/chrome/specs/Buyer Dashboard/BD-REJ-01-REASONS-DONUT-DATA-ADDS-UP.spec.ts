import { test, expect, sum, round2, openDashboard, chartDrawn } from './_support/dash';
// Manual: TC_BREJ_DONUT_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it.
test("BD-REJ-01-REASONS-DONUT-DATA-ADDS-UP The withdrawal/rejection reasons list the documented reasons and their counts and amounts add up to the rejected + withdrawn + disputed totals", async ({ page }) => {
  const api = await openDashboard(page);
  expect(await chartDrawn(page, 'rejectOrWithdrawnStake')).toBe(true);
  const rows: any[] = api.reasons.data;
  const overall = rows.filter((r) => r.status === 'OVERALL');
  for (const reason of ['Delivery not complete', 'CASS shipment', 'Service not requested', 'Weight dispute']) expect(overall.map((r) => r.reason), reason).toContain(reason);
  const others = rows.filter((r) => r.status !== 'OVERALL');
  expect(sum(overall.map((r) => r.count)), 'counts').toBe(sum(others.map((r) => r.count)));
  expect(round2(sum(overall.map((r) => r.amount))), 'amounts').toBe(round2(sum(others.map((r) => r.amount))));
});
