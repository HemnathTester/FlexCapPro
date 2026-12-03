import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_041.
test("BP-S8-PAY-09-INCOMPLETE-CARD-NUMBER-SHOWS-A-MESSAGE An incomplete Card number (5123 4500) is refused with \"Your card number is incomplete\" and 3-D Secure does not start", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, page: pay, hpp } = await openPayPage(browser, data.paymentLink);
  await fillPayForm(hpp, { number: '51234500' });
  await hpp.locator('input[name=owner]').press('Tab').catch(() => undefined);
  await pay.waitForTimeout(1500);
  if (!(await payBlocked(hpp))) await pressPay(hpp);
  await pay.waitForTimeout(5000);
  expect(acsOf(pay), '3-D Secure must not start').toBeUndefined();
  const msg = (await hpp.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: msg });
  expect(msg).toContain('Your card number is incomplete');
  await ctx.close();
});
