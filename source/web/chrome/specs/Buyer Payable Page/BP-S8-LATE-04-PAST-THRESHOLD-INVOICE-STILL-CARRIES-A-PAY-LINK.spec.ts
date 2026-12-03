import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: extra (owner rule: no payment after the threshold days). The refusal itself is right; the offer of the link is misleading (OQ-BP-10).
test("BP-S8-LATE-04-PAST-THRESHOLD-INVOICE-STILL-CARRIES-A-PAY-LINK The Tax Invoice PDF of a Pending invoice past its threshold should not offer \"Click here to PAY\" (the link only leads to an error) @known-defect", async ({ page, browser }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  const today = new Date().toISOString().slice(0, 10);
  const late = (pay.invoices as any[]).find((i) => i.invoiceStatus === 'PENDING' && i.thresholdDate < today);
  expect(late, 'a Pending invoice past its threshold exists').toBeTruthy();
  const res = (await apiGet(page, '/auth/invoice/by-invoice-number?invoiceNumber=' + encodeURIComponent(late.invoiceNumber))).data;
  const pdf = Buffer.from(res.invoiceFile, 'base64').toString('latin1');
  expect(pdf, late.invoiceNumber + ' (threshold ' + late.thresholdDate + ') must not offer a pay link').not.toContain('/URI (');
});
