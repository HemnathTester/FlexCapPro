import { test, expect, sum, round2, openDashboard, openPayables } from './_support/dash';
// Manual: TC_BPAYDUE_SUM_01.
test("BD-DUE-03-PENDING-BAR-MATCHES-PAYABLES-PENDING-INVOICES The PENDING Overdue + Current amount of the chart equals the amount of the PENDING invoices in Payables", async ({ page }) => {
  const api = await openDashboard(page);
  const p = api.due.data.PENDING['2026'].AllQuarters;
  const pay = await openPayables(page);
  const pending = round2(sum(pay.invoices.filter((i) => i.invoiceStatus === 'PENDING').map((i) => i.pendingAmount)));
  expect(round2(p.overDue + p.pending)).toBe(pending);
});
