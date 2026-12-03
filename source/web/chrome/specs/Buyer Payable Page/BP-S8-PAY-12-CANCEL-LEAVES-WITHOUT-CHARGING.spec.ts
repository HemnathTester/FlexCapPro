import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_047.
test("BP-S8-PAY-12-CANCEL-LEAVES-WITHOUT-CHARGING Cancel on the Pay form leaves the payment: nothing is charged and the invoice is still Pending", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, page: pay, hpp } = await openPayPage(browser, data.paymentLink);
  await fillPayForm(hpp);
  await pressCancel(hpp);
  await pay.waitForTimeout(5000);
  test.info().annotations.push({ type: 'observed', description: 'after Cancel: ' + pay.url() + ' | ' + (await pay.locator('body').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 200) });
  expect(acsOf(pay)).toBeUndefined();
  await ctx.close();
  const after = await invoiceData(page, PAY_INVOICE);
  expect(after.status).toBe('PENDING');
  expect(after.paidAmount).toBe(0);
});
