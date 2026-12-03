import { test, expect, openDashboard } from './_support/dash';
// Manual: TC_CALC_AVGPAYDAYS_01.
test("BD-CAL-16-AVERAGE-PAY-DAYS-PER-QUARTER-ARE-THE-ROUNDED-MEAN In every quarter Avg Pay Days is the total paid days divided by the settled invoices, rounded", async ({ page }) => {
  const api = await openDashboard(page);
  const cr = api.spend.data.creditReview['2026'];
  for (const [k, v] of Object.entries<any>(cr)) if (k !== 'AllQuarters') expect(v.averagePayDays, k).toBe(Math.round(v._totalPayDays / v._invoiceCount));
});
