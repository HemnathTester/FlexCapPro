import { test, expect, readTaxInvoicePdf, PDF_PAY_INVOICE, BULK_PREFIX, invoiceData } from './_support/payable';

// Manual: TC_PAY_030 (extra: paid invoice). Needs a PAID invoice raised for the payment checks (BP_PDF_PAY_INVOICE after BP-S13-PDFPAY-01, or BP_BULK_PREFIX).
test("BP-S13-PDFPAY-02-PDF-OF-A-PAID-INVOICE-HAS-NO-PAY-BUTTON The invoice PDF of a PAID invoice shows the invoice details without \"Click here to PAY\" and without a pay link", async ({ page }) => {
  const number = PDF_PAY_INVOICE || (BULK_PREFIX ? BULK_PREFIX + 'A' : '');
  test.skip(!number, 'BP_PDF_PAY_INVOICE or BP_BULK_PREFIX is not set (a paid invoice raised for the payment checks is needed)');
  test.setTimeout(3 * 60 * 1000);
  test.skip((await invoiceData(page, number)).status !== 'PAID', 'the invoice is not PAID');
  const pdf = await readTaxInvoicePdf(page, number);
  expect(pdf.text).toContain('TAX INVOICE');
  expect(pdf.text).toContain(number);
  expect(pdf.text).toContain('Ten Dirham');
  expect(pdf.text).not.toContain('Click here to PAY');
  expect(pdf.links).toHaveLength(0);
});
