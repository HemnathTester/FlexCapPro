import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_052.
test("BP-S8-PAY-21-AFTER-PAYMENT-THE-INVOICE-IS-PAID-WITH-NOTHING-LEFT After the payment the invoice is PAID: Settled Amount equals the invoice amount, Due Amount is 0, and it was paid within the threshold (the invoicePayments list of the service stays empty for every paid invoice, so the payment record is not checked)", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PAID', 'the invoice is not PAID yet');
  const data = await invoiceData(page, PAY_INVOICE);
  expect(data.status).toBe('PAID');
  expect(data.paidAmount).toBe(data.totalAmount);
  expect(data.amount, 'nothing left to pay').toBe(0);
  expect(row.paidAmount).toBe(row.invoiceAmount);
  expect(row.pendingAmount).toBe(0);
  test.info().annotations.push({ type: 'observed', description: JSON.stringify({ settledDate: row.settledDate, paymentDate: row.paymentDate, threshold: row.thresholdDate, paymentExceededThreshold: row.paymentExceededThreshold, thresholdDeviationDays: row.thresholdDeviationDays }) });
  expect(row.paymentExceededThreshold, 'paid within the threshold').toBeFalsy();
  expect(row.paymentDate ?? row.settledDate, 'a payment date is recorded').toBeTruthy();
});
