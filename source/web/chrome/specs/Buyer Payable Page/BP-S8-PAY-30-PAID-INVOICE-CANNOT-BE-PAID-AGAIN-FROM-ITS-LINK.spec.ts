import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_036.
test("BP-S8-PAY-30-PAID-INVOICE-CANNOT-BE-PAID-AGAIN-FROM-ITS-LINK After the payment the pay link of the same invoice no longer opens a card form (no second payment can be started)", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PAID', 'the invoice is not PAID yet');
  const data = await invoiceData(page, PAY_INVOICE);
  const ctx = await browser.newContext({ baseURL: process.env.BASE_URL });
  const p = await ctx.newPage();
  await p.goto(data.paymentLink);
  await p.waitForTimeout(15000);
  const text = (await p.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: text.slice(0, 300) });
  expect(hppOf(p), 'no card form for a PAID invoice').toBeUndefined();
  expect(text).not.toMatch(/Pay \d/);
  await ctx.close();
});
