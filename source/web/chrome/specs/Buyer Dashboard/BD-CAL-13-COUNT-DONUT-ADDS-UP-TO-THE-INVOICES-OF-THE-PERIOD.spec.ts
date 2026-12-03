import { test, expect, sum, openDashboard, legendOf } from './_support/dash';
// Manual: TC_CALC_DONUT_SUM_01. This week the account raised no invoices, so both sides are 0.
test("BD-CAL-13-COUNT-DONUT-ADDS-UP-TO-THE-INVOICES-OF-THE-PERIOD Outstanding + Settled + Withdrawn + Rejected of the donut equals the invoices raised in the period", async ({ page }) => {
  const api = await openDashboard(page);
  const legend = await legendOf(page, 'invoiceCountDistribution');
  const total = sum(legend.map((l) => Number(l.value.replace(/,/g, ''))));
  expect(total).toBe(api.week.data.current.raisedInRange.totalInvoicesRaised);
});
