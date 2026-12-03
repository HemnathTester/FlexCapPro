import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: extra (double payment). Gap review 2026-10-28 (Buyer Payable Page). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-28); runs once per invoice.
test("BP-S16-PART-03-TWO-MAKE-PAYMENT-ATTEMPTS-AT-THE-SAME-TIME-ON-ONE-INVOICE-CHARGE-IT-ON Two Make Payment attempts at the same time on one invoice charge it once only", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  test.skip(!G1 || !G2, 'BP_G1 and BP_G2 are not set: this script really pays / rejects invoices raised for the gap checks (tags GA..GG)');
  const n = g('GC');
  test.skip((await invoiceState(page, n)).status !== 'PENDING', 'the invoice is not Pending any more');
  const p2 = await page.context().newPage();
  const go = async (p: typeof page) => { const row = await findRow(p, n); await openRowMenu(p, row); await menuItem(row, 'Make Payment').click(); await paymentDialog(p).getByRole('button', { name: 'Proceed' }).click(); const d = amountDialog(p); await expect(d).toBeVisible({ timeout: 30000 }); await d.getByText('Pay full amount').click(); return d; };
  const [d1, d2] = [await go(page), await go(p2)];
  await Promise.all([d1.getByRole('button', { name: 'Make Payment' }).click(), d2.getByRole('button', { name: 'Make Payment' }).click()]);
  await page.waitForTimeout(15000);
  const s = await invoiceState(page, n);
  console.log('GC after two payments', JSON.stringify(s));
  expect(s.paid, 'the invoice must not be paid twice').toBeLessThanOrEqual(10);
  expect(s.status).toBe('PAID');
});
