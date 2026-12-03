import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_037.
test("BP-S8-PAY-02-PAY-PAGE-HEADER-SHOWS-THE-INVOICE The Pay page header shows PENDING, the invoice number, invoice date, due date, the supplier it bills to and the currency", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const human = (iso: string) => { const [y, m, d] = iso.split('-'); return Number(d) + ' ' + MON[Number(m) - 1] + ' ' + y; };
  const { ctx, page: pay } = await openPayPage(browser, data.paymentLink);
  const text = (await pay.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text).toContain('PENDING');
  expect(text).toContain('Invoice #' + PAY_INVOICE);
  expect(text).toContain('INVOICE DATE ' + human(data.invoiceDate));
  expect(text).toContain('DUE DATE ' + human(data.invoiceDueDate));
  expect(text).toContain('BILLING TO ' + data.supplierName);
  expect(text).toContain('Currency ' + data.currency);
  await ctx.close();
});
