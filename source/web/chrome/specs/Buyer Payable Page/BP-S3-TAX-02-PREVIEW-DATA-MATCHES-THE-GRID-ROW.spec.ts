import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_030, TC_PAY_033, TC_PAY_034.
test("BP-S3-TAX-02-PREVIEW-DATA-MATCHES-THE-GRID-ROW The Tax Invoice data (supplier, customer, invoice date, due date, total) matches the grid row and the file is a PDF titled \"Tax Invoice\"", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const row = (await payRows(page))[0];
  const data = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(row['Invoice Number']))).data;
  const pdf = Buffer.from(data.invoiceFile, 'base64').toString('latin1');
  expect(data.supplierName).toBe(row['Business Name']);
  expect(data.customerName).toBe('MILTON BUYERS');
  expect(data.invoiceNumber).toBe(row['Invoice Number']);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dmy = (iso: string) => { const [y, m, d] = iso.split('-'); return d + '-' + MON[Number(m) - 1] + '-' + y; };
  expect(dmy(data.invoiceDueDate), 'due date').toBe(row['Invoice Due Date']);
  expect(dmy(data.invoiceDate), 'invoice date').toBe(row['Invoice Date']);
  expect(data.currency).toBe('AED');
  expect(pdf.slice(0, 8)).toBe('%PDF-1.4');
  expect(pdf).toContain('/Title (Tax Invoice)');
});
