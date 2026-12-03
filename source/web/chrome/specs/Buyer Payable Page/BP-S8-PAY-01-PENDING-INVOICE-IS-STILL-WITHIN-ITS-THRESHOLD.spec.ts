import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_035. Within-threshold payment is the owner's rule of 2026-10-23.
test("BP-S8-PAY-01-PENDING-INVOICE-IS-STILL-WITHIN-ITS-THRESHOLD The fresh Pending invoice is within its threshold: today is on or before its Threshold Date, the Threshold Date is the invoice date plus the agreed pay days, and the service hands out a pay link", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const today = new Date().toISOString().slice(0, 10);
  expect(row.thresholdDate >= today, 'threshold ' + row.thresholdDate + ' is not before today ' + today).toBe(true);
  expect(row.invoiceDueDate >= today).toBe(true);
  const plus = (iso: string, n: number) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
  expect(row.thresholdDate, 'threshold = invoice date + agreed pay days').toBe(plus(row.invoiceDate, row.agreedPayDays));
  expect(data.paymentLink).toMatch(/^https:\/\/uat\.freightpay\.flexcappro\.com\/pay-by-link\/[0-9a-f-]{36}$/);
});
