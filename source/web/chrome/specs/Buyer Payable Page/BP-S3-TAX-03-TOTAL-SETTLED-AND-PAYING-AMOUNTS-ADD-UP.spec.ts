import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_031.
test("BP-S3-TAX-03-TOTAL-SETTLED-AND-PAYING-AMOUNTS-ADD-UP Total Amount minus Settled Amount equals the Pending (paying) amount, and all three equal the grid row (Invoice Amount, Settled Amount, Due Amount)", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const row = (await payRows(page))[0];
  const data = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(row['Invoice Number']))).data;
  const pdf = Buffer.from(data.invoiceFile, 'base64').toString('latin1');
  expect(data.totalAmount, 'total').toBe(parseAmount(row['Invoice Amount']));
  expect(data.paidAmount, 'settled').toBe(parseAmount(row['Settled Amount']));
  expect(data.amount, 'pending / paying').toBe(parseAmount(row['Due Amount']));
  expect(Math.round((data.totalAmount - data.paidAmount) * 100) / 100, 'total - settled = pending').toBe(data.amount);
});
