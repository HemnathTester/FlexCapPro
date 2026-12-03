import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-MENU-02-THE-THREE-DOT-MENU-OF-A-PARTIALLY-PAID-INVOICE-OFFERS-MAKE-PAYMENT-AND The three-dot menu of a Partially Paid invoice offers Make Payment and Download but not Reject Invoice", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const { inv } = await pickInvoice(page, (i) => i.invoiceStatus === 'PARTIALLY_PAID');
  expect(inv, 'a Partially Paid invoice exists').toBeTruthy();
  const row = await findRow(page, inv.invoiceNumber);
  expect(await openRowMenu(page, row)).toEqual(['Make Payment', 'Download']);
});
