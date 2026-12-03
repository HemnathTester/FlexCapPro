import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_044. It keeps four digits so an Amex CVV fits.
test("BP-S8-PAY-11-CVV-IS-MASKED-AND-LIMITED-TO-DIGITS The CVV box hides what is typed, keeps digits only and at most four of them @known-defect", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, hpp } = await openPayPage(browser, data.paymentLink);
  const cvv = hpp.locator('input[name=cvv]');
  await cvv.pressSequentially('a12345', { delay: 25 });
  expect(await cvv.inputValue(), 'digits only, four at most').toBe('1234');
  const hidden = await cvv.evaluate((e) => (e as HTMLInputElement).type === 'password' || (getComputedStyle(e).getPropertyValue('-webkit-text-security') || 'none') !== 'none');
  expect(hidden, 'what is typed in the CVV box is hidden').toBe(true);
  await ctx.close();
});
