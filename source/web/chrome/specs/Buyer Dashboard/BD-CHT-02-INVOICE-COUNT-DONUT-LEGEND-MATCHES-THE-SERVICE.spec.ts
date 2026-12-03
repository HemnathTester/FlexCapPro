import { test, expect, openDashboard, legendOf, chartDrawn } from './_support/dash';
// Manual: TC_BDASH_CHART_02. The period is the fixed "Last 7 Days"; the Payables tiles have no period, so they cannot be compared with this legend (OQ-BD-2). This week every count is 0.
test("BD-CHT-02-INVOICE-COUNT-DONUT-LEGEND-MATCHES-THE-SERVICE The Invoice Count Distribution legend (Outstanding, Settled, Withdrawn, Rejected) matches the counts of the service for the same period", async ({ page }) => {
  const api = await openDashboard(page);
  const legend = await legendOf(page, 'invoiceCountDistribution');
  expect(legend.map((l) => l.label)).toEqual(['Outstanding', 'Settled', 'Withdrawn', 'Rejected']);
  const c = api.myDash.data.current;
  const want = [c.PENDING.count, c.SETTLED.count, c.WITHDRAWN.count, c.REJECTED.count];
  expect(legend.map((l) => Number(l.value.replace(/,/g, '')))).toEqual(want);
  expect(await chartDrawn(page, 'invoiceCountDistribution')).toBe(true);
});
