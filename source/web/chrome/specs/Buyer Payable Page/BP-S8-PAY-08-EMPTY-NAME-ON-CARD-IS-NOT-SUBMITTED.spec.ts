import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_045.
test("BP-S8-PAY-08-EMPTY-NAME-ON-CARD-IS-NOT-SUBMITTED Leaving the Name on card empty on the Pay form does not start 3-D Secure and the page tells the Buyer what is missing @known-defect", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, page: pay, hpp } = await openPayPage(browser, data.paymentLink);
  await fillPayForm(hpp, { name: '' });
  await hpp.locator('input[name=owner]').press('Tab').catch(() => undefined);
  await pay.waitForTimeout(1200);
  if (!(await payBlocked(hpp))) await pressPay(hpp);
  await pay.waitForTimeout(5000);
  expect(acsOf(pay), '3-D Secure must not start').toBeUndefined();
  const msg = (await hpp.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: msg });
  const extra = msg.replace('PGW Product Prod Pay with card Card details Card number Expiry date CVV Name on card Pay 10.00 AED Cancel', '').trim();
  expect(extra, 'a message tells the Buyer what is missing').not.toBe('');
  await ctx.close();
});
