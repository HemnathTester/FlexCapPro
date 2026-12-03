import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_052.
test("BP-S8-PAY-22-PAID-INVOICE-LISTS-UNDER-THE-SETTLED-TILE-AND-NOT-OUTSTANDING The paid invoice shows under the Invoices Settled tile as PAID and no longer under Outstanding", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PAID', 'the invoice is not PAID yet');
  for (const [label, expected] of [['Invoices Settled', true], ['Outstanding Invoices', false]] as const) {
    await page.locator('.custom-metric-card').filter({ hasText: label }).first().click();
    await page.waitForTimeout(2500);
    await payFilter(page).fill(PAY_INVOICE);
    await page.waitForTimeout(2200);
    const rows = (await payRows(page)).map((r) => r['Invoice Number']);
    expect(rows.includes(PAY_INVOICE), label).toBe(expected);
    if (expected) expect((await payRows(page))[0]['Payment Status']).toBe('PAID');
    await payFilter(page).fill('');
  }
});
