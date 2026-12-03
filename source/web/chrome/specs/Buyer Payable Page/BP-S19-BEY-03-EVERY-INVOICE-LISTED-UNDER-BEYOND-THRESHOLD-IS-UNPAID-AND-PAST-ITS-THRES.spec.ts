import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-03-EVERY-INVOICE-LISTED-UNDER-BEYOND-THRESHOLD-IS-UNPAID-AND-PAST-ITS-THRES Every invoice listed under Beyond Threshold is unpaid and past its threshold date: none is PAID, WITHDRAWN, REJECTED, OFFLINE or DISCOUNT", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const b = await openBeyond(page);
  const today = new Date().toISOString().slice(0, 10);
  const bad = (b.invoices as any[]).filter((i) => !['PENDING', 'PARTIALLY_PAID', 'DISPUTED', 'REJECTION', 'PARTIALLY_OFFLINE_PAID'].includes(i.invoiceStatus) || String(i.thresholdDate).slice(0, 10) > today || !(i.pendingAmount > 0));
  expect(bad.map((i) => i.invoiceNumber + ' ' + i.invoiceStatus + ' ' + i.thresholdDate + ' ' + i.pendingAmount), 'invoices that do not belong here').toEqual([]);
});
