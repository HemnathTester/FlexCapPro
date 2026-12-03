import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-04-BEYOND-THRESHOLD-LISTS-EXACTLY-THE-UNPAID-INVOICES-OF-THE-PAY-INVOICES-P Beyond Threshold lists exactly the unpaid invoices of the Pay invoices page whose threshold date has passed", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const main = await openPayables(page);
  const b = await openBeyond(page);
  const today = new Date().toISOString().slice(0, 10);
  const expected = (main.invoices as any[]).filter((i) => ['PENDING', 'PARTIALLY_PAID', 'DISPUTED', 'REJECTION', 'PARTIALLY_OFFLINE_PAID'].includes(i.invoiceStatus) && i.pendingAmount > 0 && String(i.thresholdDate).slice(0, 10) < today).map((i) => i.invoiceNumber).sort();
  const got = (b.invoices as any[]).map((i) => i.invoiceNumber).sort();
  expect(got.filter((n) => !expected.includes(n)), 'listed here but not past threshold on the main page').toEqual([]);
  expect(expected.filter((n) => !got.includes(n)), 'past threshold on the main page but missing here').toEqual([]);
});
