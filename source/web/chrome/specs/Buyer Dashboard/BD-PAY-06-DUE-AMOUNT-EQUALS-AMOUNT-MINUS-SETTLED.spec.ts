import { test, expect, parseAmount, openPayables, payRows } from './_support/dash';
// Manual: TC_PAY_DUEAMT_01.
test("BD-PAY-06-DUE-AMOUNT-EQUALS-AMOUNT-MINUS-SETTLED For paid, partly paid and pending invoices Due Amount = Invoice Amount - Settled Amount (no credit note on any row) @known-defect", async ({ page }) => {
  const pay = await openPayables(page);
  const rows = pay.invoices.filter((i) => ['PAID', 'PARTIALLY_PAID', 'PENDING'].includes(i.invoiceStatus));
  expect(rows.length).toBeGreaterThan(0);
  const bad = rows.filter((i) => Math.abs(i.invoiceAmount - i.paidAmount - i.pendingAmount) > 0.01).map((i) => i.invoiceNumber + ' ' + i.invoiceStatus + ' ' + i.invoiceAmount + '-' + i.paidAmount + '!=' + i.pendingAmount);
  expect(bad.slice(0, 5), bad.length + ' rows do not add up').toEqual([]);
  const shown = (await payRows(page)).filter((r) => r['Payment Status'] === 'PAID');
  for (const r of shown) expect(parseAmount(r['Invoice Amount']) - parseAmount(r['Settled Amount']) - parseAmount(r['Credit Note']), r['Invoice Number']).toBe(parseAmount(r['Due Amount']));
});
