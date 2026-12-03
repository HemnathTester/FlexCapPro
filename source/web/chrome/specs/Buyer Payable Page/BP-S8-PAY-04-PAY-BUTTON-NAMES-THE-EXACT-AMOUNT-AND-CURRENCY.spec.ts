import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_039.
test("BP-S8-PAY-04-PAY-BUTTON-NAMES-THE-EXACT-AMOUNT-AND-CURRENCY The card button reads \"Pay 10.00 AED\" (the paying amount with two decimals and the currency) and Cancel is offered", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, hpp } = await openPayPage(browser, data.paymentLink);
  await expect(payButton(hpp)).toHaveText('Pay ' + data.amount.toFixed(2) + ' ' + data.currency);
  await expect(hpp.getByRole('button', { name: /Cancel/ })).toBeVisible();
  await ctx.close();
});
