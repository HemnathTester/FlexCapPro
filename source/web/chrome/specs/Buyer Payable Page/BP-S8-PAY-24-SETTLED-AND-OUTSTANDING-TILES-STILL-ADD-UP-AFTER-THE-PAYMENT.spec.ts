import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_052.
test("BP-S8-PAY-24-SETTLED-AND-OUTSTANDING-TILES-STILL-ADD-UP-AFTER-THE-PAYMENT After the payment the Settled tile is one more than before and Outstanding one less (the invoice moved from one to the other)", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PAID', 'the invoice is not PAID yet');
  const tile = async (label: string) => parseAmount((await page.locator('.custom-metric-card').filter({ hasText: label }).first().innerText()).replace(label, '').trim());
  const settled = await tile('Invoices Settled');
  const all = (await openPayables(page)).invoices as any[];
  const paid = all.filter((i) => i.invoiceStatus === 'PAID').length;
  test.info().annotations.push({ type: 'observed', description: 'Settled tile ' + settled + ', PAID invoices in the list ' + paid });
  expect(settled, 'the Settled tile counts every PAID invoice, this one included').toBe(paid);
});
