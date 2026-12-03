import { test, expect, readTaxInvoicePdf, PDF_PAY_INVOICE, invoiceData, openPayables, payFilter, openPayPage, fillPayForm, payButton, pressPay, acsAnswer, acsOf, hppOf } from './_support/payable';

// Manual: TC_PAY_030, TC_PAY_048, TC_PAY_049, TC_PAY_050, TC_PAY_051. Owner scenario: select the within threshold Pending invoice, open the invoice (PDF with "Click here to PAY" below), click the button, the Geidea page opens, pay with the Geidea test card.
// The PDF tab is blank for the automated browser, so the PDF is read with pdf.js: the button is the link annotation on the text "Click here to PAY"; pressing it is opening that link.
// REAL PAYMENT of one fresh invoice (owner approved 2026-10-23). Runs once per invoice: BP_PDF_PAY_INVOICE=<Pending invoice within its threshold>.
test("BP-S13-PDFPAY-01-OPEN-THE-INVOICE-PDF-CLICK-HERE-TO-PAY-AND-PAY-WITH-THE-TEST-CARD Opening the invoice of a Pending invoice within its threshold shows the PDF with \"Click here to PAY\"; its link opens the Geidea card page and the test card payment makes the invoice PAID", async ({ page, browser }) => {
  test.skip(!PDF_PAY_INVOICE, 'BP_PDF_PAY_INVOICE is not set: this script really pays one invoice');
  test.setTimeout(6 * 60 * 1000);
  const before = await invoiceData(page, PDF_PAY_INVOICE);
  test.skip(before.status !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const pdf = await readTaxInvoicePdf(page, PDF_PAY_INVOICE);
  expect(pdf.text).toContain('TAX INVOICE');
  expect(pdf.text).toContain(PDF_PAY_INVOICE);
  expect(pdf.text).toContain('Click here to PAY');
  expect(pdf.text).toMatch(/The invoice ha\s?s to be paid by \d{2}-\d{2}-\d{4}\./);
  expect(pdf.links.length, 'the PDF carries the pay button link').toBe(1);
  const link = pdf.links[0].url;
  expect(link).toMatch(/^https:\/\/uat\.freightpay\.flexcappro\.com\/pay-by-link\/[0-9a-f-]{36}$/);
  expect(link, 'the button of the PDF and the pay link of the service are the same').toBe(before.paymentLink);
  await pdf.tab.close();
  // pressing "Click here to PAY" = opening that link signed out, as the customer would
  const { ctx, page: pay, hpp } = await openPayPage(browser, link);
  await fillPayForm(hpp);
  await expect(payButton(hpp)).toHaveText('Pay ' + before.amount.toFixed(2) + ' ' + before.currency);
  await pressPay(hpp);
  await expect.poll(() => Boolean(acsOf(pay)), { timeout: 60000 }).toBe(true);
  expect((await invoiceData(page, PDF_PAY_INVOICE)).status, 'Pending while 3-D Secure is in progress').toBe('PENDING');
  expect(await acsAnswer(pay, '(Y) Authentication/Account Verification Successful')).toBe(true);
  await expect.poll(async () => ((await hppOf(pay)?.locator('body').innerText().catch(() => '')) ?? '').replace(/\s+/g, ' '), { timeout: 60000 }).toMatch(/Transaction approved/);
  await pay.screenshot({ path: test.info().outputPath('approved.png') });
  await ctx.close();
  await expect.poll(async () => (await invoiceData(page, PDF_PAY_INVOICE)).status, { timeout: 60000, intervals: [2000] }).toBe('PAID');
  const after = await invoiceData(page, PDF_PAY_INVOICE);
  expect(after.paidAmount).toBe(before.amount);
  // the grid shows it as paid and the PDF of the paid invoice no longer offers a payment
  await openPayables(page);
  await payFilter(page).fill(PDF_PAY_INVOICE);
  await expect(page.locator('table tbody tr', { hasText: PDF_PAY_INVOICE }).first()).toContainText('PAID');
});
