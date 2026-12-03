import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: TC_PAY_020..024 (several rows). Gap review 2026-10-28 (Buyer Payable Page). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-28); runs once per invoice.
test("BP-S16-REJ-01-SELECTING-TWO-PENDING-INVOICES-AND-PRESSING-INVOICE-REJECT-REJECTS-BOT Selecting two Pending invoices and pressing INVOICE REJECT rejects both with the chosen reason", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  test.skip(!G1 || !G2, 'BP_G1 and BP_G2 are not set: this script really pays / rejects invoices raised for the gap checks (tags GA..GG)');
  const a = g('GD'), b = g('GE');
  test.skip((await invoiceState(page, a)).status !== 'PENDING' || (await invoiceState(page, b)).status !== 'PENDING', 'the invoices are not Pending any more');
  await openPayables(page);
  await payFilter(page).fill('QABMVRG');
  for (const n of [a, b]) await page.locator('table tbody tr', { hasText: n }).first().locator('input[type=checkbox]').check();
  await page.getByText('INVOICE REJECT').first().click();
  const dlg = page.locator('mat-dialog-container, [role=dialog], .swal2-popup').filter({ has: page.locator('select#reasonType') }).first();
  await expect(dlg).toBeVisible({ timeout: 15000 });
  await dlg.locator('select#reasonType').selectOption({ label: 'Rate dispute' });
  await dlg.getByRole('button', { name: /^Reject/ }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();
  for (const n of [a, b]) await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 60000, intervals: [2000] }).toMatch(/REJECT/);
});
