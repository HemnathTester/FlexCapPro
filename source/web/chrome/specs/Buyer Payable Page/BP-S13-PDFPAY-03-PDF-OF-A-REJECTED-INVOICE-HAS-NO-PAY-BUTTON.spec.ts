import { test, expect, readTaxInvoicePdf, openPayables } from './_support/payable';

// Manual: TC_PAY_030 (extra: rejected invoice). Reads the first REJECTED invoice of the list; nothing is changed.
test("BP-S13-PDFPAY-03-PDF-OF-A-REJECTED-INVOICE-HAS-NO-PAY-BUTTON The invoice PDF of a REJECTED invoice shows the invoice and carries no pay button or link", async ({ page }) => {
  test.setTimeout(3 * 60 * 1000);
  const pay = await openPayables(page);
  const inv = pay.invoices.find((i: any) => i.invoiceStatus === 'REJECTED') as any;
  expect(inv, 'a REJECTED invoice exists').toBeTruthy();
  const pdf = await readTaxInvoicePdf(page, inv.invoiceNumber);
  expect(pdf.text).toContain('TAX INVOICE');
  expect(pdf.text).toContain(inv.invoiceNumber);
  test.info().annotations.push({ type: 'observed', description: 'REJECTED mark in the PDF of ' + inv.invoiceNumber + ': ' + pdf.text.includes('REJECTED') });
  expect(pdf.text).not.toContain('Click here to PAY');
  expect(pdf.links).toHaveLength(0);
});
