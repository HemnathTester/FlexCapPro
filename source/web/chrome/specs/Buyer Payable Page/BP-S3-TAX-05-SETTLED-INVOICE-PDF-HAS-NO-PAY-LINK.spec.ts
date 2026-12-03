import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_036.
test("BP-S3-TAX-05-SETTLED-INVOICE-PDF-HAS-NO-PAY-LINK The PDF of a PAID invoice has no pay link and shows nothing left to pay (amount 0)", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Invoices Settled" }).first().click();
  await page.waitForTimeout(3000);
  const row = (await payRows(page))[0];
  const data = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(row['Invoice Number']))).data;
  const pdf = Buffer.from(data.invoiceFile, 'base64').toString('latin1');
  expect(row['Payment Status']).toBe('PAID');
  expect(pdf, 'no pay link in the PDF').not.toContain('/URI (');
  expect(data.amount, 'nothing left to pay').toBe(0);
  expect(data.paidAmount).toBe(data.totalAmount);
});
