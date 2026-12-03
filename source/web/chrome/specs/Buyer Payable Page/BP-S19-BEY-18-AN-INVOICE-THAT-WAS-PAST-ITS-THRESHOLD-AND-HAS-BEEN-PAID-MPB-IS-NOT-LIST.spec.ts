import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-18-AN-INVOICE-THAT-WAS-PAST-ITS-THRESHOLD-AND-HAS-BEEN-PAID-MPB-IS-NOT-LIST An invoice paid with Make Payment (MPB, invoice dated 40 days back) is not listed under Beyond Threshold and is on the Pay invoices page as PAID", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set');
  const n = mpNum('MPB');
  const b = await openBeyond(page);
  expect((b.invoices as any[]).map((i) => i.invoiceNumber)).not.toContain(n);
  const main = await openPayables(page);
  expect((main.invoices as any[]).find((i) => i.invoiceNumber === n)?.invoiceStatus).toBe('PAID');
});
