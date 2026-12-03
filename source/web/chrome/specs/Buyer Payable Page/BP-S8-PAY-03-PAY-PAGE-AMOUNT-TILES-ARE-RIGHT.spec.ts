import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_038, TC_PAY_061. TC_PAY_061 ("Paying Amount cannot exceed the Pending Amount, if editable"): the Paying Amount is not editable, so there is nothing to exceed.
test("BP-S8-PAY-03-PAY-PAGE-AMOUNT-TILES-ARE-RIGHT Total, Settled, Pending and Paying Amount on the Pay page equal the invoice (10, 0, 10, 10) and the Paying Amount is not an editable box", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, page: pay } = await openPayPage(browser, data.paymentLink);
  const text = (await pay.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text).toContain('Total Amount ' + data.totalAmount);
  expect(text).toContain('Settled Amount ' + data.paidAmount);
  expect(text).toContain('Pending Amount ' + data.amount);
  expect(text).toContain('Paying Amount ' + data.amount);
  expect(await pay.locator('input:visible').count(), 'no editable amount box on the page itself').toBe(0);
  await ctx.close();
});
