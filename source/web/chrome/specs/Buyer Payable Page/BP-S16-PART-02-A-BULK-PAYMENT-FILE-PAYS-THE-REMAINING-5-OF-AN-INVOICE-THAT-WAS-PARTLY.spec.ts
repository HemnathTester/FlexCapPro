import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: extra (bulk file after a partial payment). Gap review 2026-10-28 (Buyer Payable Page). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-28); runs once per invoice.
test("BP-S16-PART-02-A-BULK-PAYMENT-FILE-PAYS-THE-REMAINING-5-OF-AN-INVOICE-THAT-WAS-PARTLY A bulk payment file pays the remaining 5 of an invoice that was partly paid through Make Payment", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  test.skip(!G1 || !G2, 'BP_G1 and BP_G2 are not set: this script really pays / rejects invoices raised for the gap checks (tags GA..GG)');
  const n = g('GB');
  test.skip((await invoiceState(page, n)).status !== 'PENDING', 'the invoice is not Pending any more');
  await makePaymentFlow(page, n, { mode: 'partial', amount: '5', reason: 'QA partial payment before the bulk file' });
  await expect.poll(async () => (await invoiceState(page, n)).paid, { timeout: 120000, intervals: [3000] }).toBe(5);
  // the pay link of a partly paid invoice within its threshold asks for the remaining balance
  const dd = await invoiceData(page, n);
  const { ctx, hpp } = await openPayPage(browser, dd.paymentLink);
  expect(await hpp.locator('button[data-geidea-action=purchase]').innerText()).toContain('5.00 AED');
  await ctx.close();
  const r = await bulkUpload(page, bulkCsv([{ number: n, date: ymd(new Date()), amount: 10, pay: 5, reason: 'QA rest paid by bulk file' }]), 'qa-bulk-rest-after-make-payment.csv');
  console.log('GB bulk', r.status, JSON.stringify(r.body)?.slice(0, 500), '|', r.final.slice(0, 400));
  const s = await invoiceState(page, n);
  expect(s.paid).toBe(10);
  expect(s.status).toBe('PAID');
});
