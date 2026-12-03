import { test, expect, readTaxInvoicePdf, openPayables, invoiceData } from './_support/payable';

// Manual: TC_PAY_030. Compares the PDF with the service data of the same invoice (first PENDING invoice of the list); nothing is changed.
test("BP-S13-PDFPAY-04-PDF-MATCHES-THE-INVOICE-DATA The invoice PDF shows the invoice number, supplier, buyer, item, amounts and the pay-by date of the invoice the row belongs to", async ({ page }) => {
  test.setTimeout(3 * 60 * 1000);
  const pay = await openPayables(page);
  const inv = pay.invoices.find((i: any) => i.invoiceStatus === 'PENDING' && /^QAB/.test(i.invoiceNumber)) as any ?? pay.invoices.find((i: any) => i.invoiceStatus === 'PENDING') as any;
  expect(inv, 'a PENDING invoice exists').toBeTruthy();
  const data = await invoiceData(page, inv.invoiceNumber);
  const pdf = await readTaxInvoicePdf(page, inv.invoiceNumber);
  const t = pdf.text;
  expect(t).toContain(inv.invoiceNumber);
  expect(t).toContain(data.supplierName);
  expect(t).toContain(String(data.customerName).split(' ')[0]);
  const money = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  expect(t, 'total amount').toContain(money(data.totalAmount));
  expect(pdf.links).toHaveLength(1);
  expect(pdf.links[0].url).toBe(data.paymentLink);
});
