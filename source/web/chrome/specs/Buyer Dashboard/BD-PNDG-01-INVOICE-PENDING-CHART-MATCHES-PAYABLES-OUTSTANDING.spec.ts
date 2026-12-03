import { test, expect, near, openDashboard, openPayables } from './_support/dash';
// Manual: TC_BPEND_TREND_01. VERIFIED 2026-10-21: Dashboard Invoice Pending says 89 invoices and 83,029,178.13; Payables says 85 and 83,028,108.13.
test("BD-PNDG-01-INVOICE-PENDING-CHART-MATCHES-PAYABLES-OUTSTANDING The Invoice Pending figures (count and amount) match the Outstanding Invoices tile and Pending Amount of Payables @known-defect", async ({ page }) => {
  const api = await openDashboard(page);
  const y = api.pending.data['2026'].AllQuarters;
  const pay = await openPayables(page);
  expect(y.invoiceCount, 'pending invoices: Dashboard ' + y.invoiceCount + ' vs Payables ' + pay.summary.pendingInvoices).toBe(pay.summary.pendingInvoices);
  expect(near(y.pendingAmount, pay.summary.totalAmountPending), 'pending amount').toBe(true);
});
