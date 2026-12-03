import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: extra (second and third partial payment). Gap review 2026-10-28 (Buyer Payable Page). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-28); runs once per invoice.
test("BP-S16-PART-01-THREE-PARTIAL-PAYMENTS-THROUGH-MAKE-PAYMENT-3-3-THEN-THE-REST-MOVE-THE Three partial payments through Make Payment (3, 3, then the rest) move the invoice PARTIALLY PAID with 3, PARTIALLY PAID with 6, then PAID with 10", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  test.skip(!G1 || !G2, 'BP_G1 and BP_G2 are not set: this script really pays / rejects invoices raised for the gap checks (tags GA..GG)');
  const n = g('GA');
  const s0 = await invoiceState(page, n);
  test.skip(!['PENDING', 'PARTIALLY_PAID'].includes(s0.status) || (s0.paid ?? 0) > 6, 'the invoice is past the steps of this script');
  if (!s0.paid) {
    await makePaymentFlow(page, n, { mode: 'partial', amount: '3', reason: 'QA first partial payment 3' });
    await expect.poll(async () => (await invoiceState(page, n)).paid, { timeout: 120000, intervals: [3000] }).toBe(3);
  }
  expect((await invoiceState(page, n)).status).toBe('PARTIALLY_PAID');
  if ((await invoiceState(page, n)).paid === 3) {
    await makePaymentFlow(page, n, { mode: 'partial', amount: '3', reason: 'QA second partial payment 3' });
    await expect.poll(async () => (await invoiceState(page, n)).paid, { timeout: 120000, intervals: [3000] }).toBe(6);
  }
  expect((await invoiceState(page, n)).status).toBe('PARTIALLY_PAID');
  // the dialog now shows the remaining balance
  const row = await findRow(page, n);
  await openRowMenu(page, row);
  await menuItem(row, 'Make Payment').click();
  await paymentDialog(page).getByRole('button', { name: 'Proceed' }).click();
  const dlg = amountDialog(page);
  await expect(dlg).toBeVisible({ timeout: 20000 });
  const t = (await dlg.innerText()).replace(/\s+/g, ' ');
  expect(t).toContain('Total amount: 10 AED');
  expect(t).toContain('Due amount: 4 AED');
  await dlg.getByRole('button', { name: 'Cancel' }).click();
  // a partial amount above the balance is refused
  const r3 = await findRow(page, n);
  await openRowMenu(page, r3);
  await menuItem(r3, 'Make Payment').click();
  await paymentDialog(page).getByRole('button', { name: 'Proceed' }).click();
  const d2 = amountDialog(page);
  await expect(d2).toBeVisible({ timeout: 20000 });
  await d2.getByText('Partial Amount').click();
  await d2.locator('textarea').fill('QA amount above the balance');
  await d2.locator('input[type=number]').fill('5');
  await expect(d2.getByRole('button', { name: 'Make Payment' }), '5 is more than the 4 due').toBeDisabled();
  await d2.getByRole('button', { name: 'Cancel' }).click();
  await makePaymentFlow(page, n, { mode: 'full' });
  await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 120000, intervals: [3000] }).toBe('PAID');
  expect((await invoiceState(page, n)).paid).toBe(10);
});
