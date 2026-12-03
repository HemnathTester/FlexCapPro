import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_030. LIVE: the preview is a PDF in a new tab (blank in the automated browser), so the checks read the service data behind it.
test("BP-S3-TAX-01-INVOICE-NUMBER-OPENS-THE-TAX-INVOICE-IN-A-NEW-TAB Clicking an invoice number opens the Tax Invoice in a new tab and asks the service for exactly that invoice", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const row = (await payRows(page))[0];
  const asked = page.waitForResponse((r) => /by-invoice-number/.test(r.url()));
  const popup = page.context().waitForEvent('page', { timeout: 20000 });
  await page.locator('table tbody tr').first().locator('a').first().click();
  await popup;
  const res = await asked;
  expect(res.url()).toContain('invoiceNumber=' + row['Invoice Number']);
  expect((await res.json()).data.invoiceNumber).toBe(row['Invoice Number']);
});
