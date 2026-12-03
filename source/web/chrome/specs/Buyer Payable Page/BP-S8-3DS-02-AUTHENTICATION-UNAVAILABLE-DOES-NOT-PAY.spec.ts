import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_057.
test("BP-S8-3DS-02-AUTHENTICATION-UNAVAILABLE-DOES-NOT-PAY A 3-D Secure result of (U) Authentication not available does not pay: the invoice stays Pending with nothing settled", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, page: pay, hpp } = await openPayPage(browser, data.paymentLink);
  await fillPayForm(hpp);
  await pressPay(hpp);
  expect(await acsAnswer(pay, ACS_UNAVAILABLE), 'the 3-D Secure emulator was reached').toBe(true);
  await pay.waitForTimeout(10000);
  const text = ((await hppOf(pay)?.locator('body').innerText().catch(() => '')) ?? '').replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: text });
  expect(text).not.toMatch(/approved|successful/i);
  await ctx.close();
  const after = await invoiceData(page, PAY_INVOICE);
  expect(after.status, 'the invoice is still Pending').toBe('PENDING');
  expect(after.paidAmount, 'nothing was charged').toBe(0);
});
