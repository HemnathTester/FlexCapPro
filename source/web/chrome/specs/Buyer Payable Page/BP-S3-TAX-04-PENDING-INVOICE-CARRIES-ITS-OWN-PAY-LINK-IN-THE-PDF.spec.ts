import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_035. Opening the link starts a real payment (POST /auth/invoice/payment-link), so it is never opened: TC_PAY_035 beyond the link itself is not executed.
test("BP-S3-TAX-04-PENDING-INVOICE-CARRIES-ITS-OWN-PAY-LINK-IN-THE-PDF The PDF of a Pending invoice holds a link to the Pay by link page of that same invoice (the link is not opened)", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const row = (await payRows(page))[0];
  const data = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(row['Invoice Number']))).data;
  const pdf = Buffer.from(data.invoiceFile, 'base64').toString('latin1');
  expect(data.paymentLink).toMatch(/^https:\/\/uat\.freightpay\.flexcappro\.com\/pay-by-link\/[0-9a-f-]{36}$/);
  expect(pdf, 'the PDF link is the invoice pay link').toContain('/URI (' + data.paymentLink + ')');
  const other = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent((await payRows(page))[1]['Invoice Number']))).data;
  expect(other.paymentLink, 'each invoice has its own link').not.toBe(data.paymentLink);
});
