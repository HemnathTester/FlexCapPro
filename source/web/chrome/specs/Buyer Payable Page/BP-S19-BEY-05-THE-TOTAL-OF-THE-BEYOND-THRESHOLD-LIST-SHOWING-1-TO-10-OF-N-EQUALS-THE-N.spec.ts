import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-05-THE-TOTAL-OF-THE-BEYOND-THRESHOLD-LIST-SHOWING-1-TO-10-OF-N-EQUALS-THE-N The total of the Beyond Threshold list (\"Showing 1 to 10 of N\") equals the number of invoices the service returns and its summary total", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const b = await openBeyond(page);
  const s = await payShowing(page);
  expect(s.total).toBe(b.invoices.length);
  expect(s.total).toBe(b.summary.totalInvoices);
});
