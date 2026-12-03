import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). Read only.
test("BP-S14-MENU-03-THE-THREE-DOT-MENU-OF-A-PAID-REJECTED-DISPUTED-WITHDRAWN-PAID-OFFLINE- The three-dot menu of a Paid, Rejected, Disputed, Withdrawn, Paid Offline or Credit Note invoice offers Download only", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  const pay = await openPayables(page);
  const all = pay.invoices as any[];
  for (const st of ['PAID', 'REJECTED', 'DISPUTED', 'WITHDRAWN', 'OFFLINE_PAYMENT', 'DISCOUNT']) {
    const inv = all.find((i) => i.invoiceStatus === st && !/^QAB/.test(i.invoiceNumber)) ?? all.find((i) => i.invoiceStatus === st);
    if (!inv) continue;
    const row = await findRow(page, inv.invoiceNumber);
    expect(await openRowMenu(page, row), st + ' ' + inv.invoiceNumber).toEqual(['Download']);
  }
});
