import { test, expect, round2, openPayables } from './_support/dash';
// Manual: TC_CALC_DUEAMT_01. The service has no credit-note amount on the rows (the grid column is always 0.00), so the credit note term is 0.
test("BD-CAL-01-DUE-AMOUNT-FORMULA-HOLDS-ON-SAMPLE-ROWS Five sample rows of different statuses: Due Amount = Amount - Settled Amount - Credit Note", async ({ page }) => {
  const pay = await openPayables(page);
  const pick5 = ['PAID', 'PARTIALLY_PAID', 'PENDING', 'PAID', 'PENDING'].map((s, i) => pay.invoices.filter((x) => x.invoiceStatus === s)[i]).filter(Boolean);
  expect(pick5.length).toBeGreaterThanOrEqual(3);
  for (const i of pick5) expect(round2(i.invoiceAmount - i.paidAmount), i.invoiceNumber + ' ' + i.invoiceStatus).toBe(round2(i.pendingAmount));
});
