import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: extra (pay link opened twice). Gap review 2026-10-28 (Buyer Payable Page). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-28); runs once per invoice.
test("BP-S16-LINK-01-THE-PAY-LINK-OF-A-PENDING-INVOICE-CAN-BE-OPENED-TWICE-TWO-VISITORS-AND The pay link of a Pending invoice can be opened twice (two visitors) and both see the card page for the full amount; nothing is paid", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  test.skip(!G1 || !G2, 'BP_G1 and BP_G2 are not set: this script really pays / rejects invoices raised for the gap checks (tags GA..GG)');
  const n = g('GG');
  test.skip((await invoiceState(page, n)).status !== 'PENDING', 'the invoice is not Pending any more');
  const d = await invoiceData(page, n);
  for (let i = 0; i < 2; i++) {
    const { ctx, page: p, hpp } = await openPayPage(browser, d.paymentLink);
    expect(await hpp.locator('button[data-geidea-action=purchase]').innerText()).toContain('10.00 AED');
    await ctx.close();
  }
  expect((await invoiceState(page, n)).status).toBe('PENDING');
});
