import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_036.
test("BP-S3-TAX-06-SETTLED-INVOICE-SERVICE-STOPS-GIVING-A-PAY-LINK The service does not hand out a pay link for an invoice that is already PAID @known-defect", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Invoices Settled" }).first().click();
  await page.waitForTimeout(3000);
  const row = (await payRows(page))[0];
  const data = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(row['Invoice Number']))).data;
  const pdf = Buffer.from(data.invoiceFile, 'base64').toString('latin1');
  expect(data.paymentLink, 'a PAID invoice has no pay link').toBeFalsy();
});
