import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, invoiceState, invoiceData, payFilter, payRows, parseAmount, bulkUpload, bulkCsv, hppOf, openPayPage, UPLOAD, ymd } from './_support/payable';
const G1 = process.env.BP_G1 ?? '';
const G2 = process.env.BP_G2 ?? '';
const g = (tag: string) => (/^G[A-D]$/.test(tag) ? G1 : G2) + tag;

// Manual: TC_PAY_022 (menu route). Gap review 2026-10-28 (Buyer Payable Page). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-28); runs once per invoice.
test("BP-S16-REJ-02-REJECT-INVOICE-FROM-THE-THREE-DOT-MENU-WITH-THE-REASON-OTHERS-NEEDS-A- Reject Invoice from the three-dot menu with the reason Others needs a remark and then rejects the invoice", async ({ page, browser }) => {
  test.setTimeout(8 * 60 * 1000);
  test.skip(!G1 || !G2, 'BP_G1 and BP_G2 are not set: this script really pays / rejects invoices raised for the gap checks (tags GA..GG)');
  const n = g('GF');
  test.skip((await invoiceState(page, n)).status !== 'PENDING', 'the invoice is not Pending any more');
  const row = await findRow(page, n);
  await openRowMenu(page, row);
  await menuItem(row, 'Reject Invoice').click();
  const dlg = page.locator('mat-dialog-container, [role=dialog], .swal2-popup').filter({ has: page.locator('select#reasonType') }).first();
  await expect(dlg).toBeVisible({ timeout: 15000 });
  await dlg.locator('select#reasonType').selectOption({ label: 'Others' });
  await expect(dlg.getByRole('button', { name: /^Reject/ }), 'Others without a remark').toBeDisabled();
  await dlg.locator('textarea, input[type=text]').first().fill('QA remark from the menu route');
  await dlg.getByRole('button', { name: /^Reject/ }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();
  await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 60000, intervals: [2000] }).toMatch(/REJECT/);
});
