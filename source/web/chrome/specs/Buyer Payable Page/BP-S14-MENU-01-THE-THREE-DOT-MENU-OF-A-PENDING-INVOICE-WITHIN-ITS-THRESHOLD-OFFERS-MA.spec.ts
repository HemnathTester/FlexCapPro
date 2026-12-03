import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-MENU-01-THE-THREE-DOT-MENU-OF-A-PENDING-INVOICE-WITHIN-ITS-THRESHOLD-OFFERS-MA The three-dot menu of a Pending invoice within its threshold offers Make Payment, Download and Reject Invoice", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const { inv } = await pickInvoice(page, withinThreshold);
  expect(inv, 'a Pending invoice within its threshold exists').toBeTruthy();
  const row = await findRow(page, inv.invoiceNumber);
  expect(await openRowMenu(page, row)).toEqual(MENU_ALL);
});
