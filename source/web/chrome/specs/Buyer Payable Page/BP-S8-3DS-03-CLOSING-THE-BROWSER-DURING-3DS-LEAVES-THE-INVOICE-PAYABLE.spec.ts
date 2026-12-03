import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_060.
test("BP-S8-3DS-03-CLOSING-THE-BROWSER-DURING-3DS-LEAVES-THE-INVOICE-PAYABLE Closing the browser while the 3-D Secure screen is open leaves the invoice Pending and the pay link still opens the card form", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const first = await openPayPage(browser, data.paymentLink);
  await fillPayForm(first.hpp);
  await pressPay(first.hpp);
  await expect.poll(() => Boolean(acsOf(first.page)), { timeout: 60000 }).toBe(true);
  await first.ctx.close();
  const mid = await invoiceData(page, PAY_INVOICE);
  expect(mid.status, 'still Pending after the browser was closed').toBe('PENDING');
  expect(mid.paidAmount).toBe(0);
  const again = await openPayPage(browser, data.paymentLink);
  await expect(payButton(again.hpp)).toBeVisible();
  await again.ctx.close();
});
