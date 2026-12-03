import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). The payment call is answered locally by the test, so nothing is charged.
test("BP-S23-DBL-01-DOUBLE-CLICKING-MAKE-PAYMENT-IN-THE-AMOUNT-DIALOG-SENDS-ONE-PAYMENT-REQU Double-clicking Make Payment in the amount dialog sends one payment request only (the service is answered locally, nothing is paid)", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  let orders = 0;
  await page.route(/embedded-invoice\/order/, async (route) => {
    orders++;
    await new Promise((r) => setTimeout(r, 1500));
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'Payment successful', data: { mode: 'DIRECT_PAYMENT', session: null, payment: { id: 0, paymentAmount: 10 } } }) });
  });
  const pay = await openPayables(page);
  const inv = (pay.invoices as any[]).find((i) => i.invoiceStatus === 'PENDING' && String(i.thresholdDate).slice(0, 10) >= new Date().toISOString().slice(0, 10) && /^QAB/.test(i.invoiceNumber));
  test.skip(!inv, 'no Pending test invoice within its threshold');
  await makePaymentFlow(page, inv.invoiceNumber, { mode: 'full' }, { press: false });
  await amountDialog(page).getByRole('button', { name: 'Make Payment' }).dblclick({ noWaitAfter: true });
  await page.waitForTimeout(6000);
  expect(orders, 'payment requests sent by a double click').toBe(1);
});
