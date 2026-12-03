import { test, expect, sum, round2, openDashboard, chartDrawn } from './_support/dash';
// Manual: TC_BSPEND_METRICS_01. The chart is an ECharts canvas, so its numbers are not in the page: the script checks that it is drawn and reconciles the data behind it. The manual example values (2.84, 10, 10.83) belong to other data.
test("BD-SPD-01-AVERAGE-PAY-DAYS-MATCH-THE-INVOICE-DATA Avg Pay Days equals the total paid days divided by the number of settled invoices; the threshold and agreed days are consistent", async ({ page }) => {
  const api = await openDashboard(page);
  const cr = api.spend.data.creditReview['2026'];
  const q = ['Q1', 'Q2', 'Q3', 'Q4'].filter((k) => cr[k]).map((k) => cr[k]);
  expect(cr.AllQuarters.averagePayDays).toBe(round2(sum(q.map((x) => x._totalPayDays)) / sum(q.map((x) => x._invoiceCount))));
  expect(cr.AllQuarters.averageThresholdDays).toBe(10);
  for (const x of q) expect(x.averageAgreedPayDays).toBe(cr.AllQuarters.averageAgreedPayDays);
  expect(await chartDrawn(page, 'creditReview')).toBe(true);
});
