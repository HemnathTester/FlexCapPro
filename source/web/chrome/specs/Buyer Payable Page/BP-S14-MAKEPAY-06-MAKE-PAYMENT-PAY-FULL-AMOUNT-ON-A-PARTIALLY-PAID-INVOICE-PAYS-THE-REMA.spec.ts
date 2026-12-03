import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-26); runs once per invoice.
test("BP-S14-MAKEPAY-06-MAKE-PAYMENT-PAY-FULL-AMOUNT-ON-A-PARTIALLY-PAID-INVOICE-PAYS-THE-REMA Make Payment > Pay full amount on a Partially Paid invoice pays the remaining 5: it becomes PAID, the Partially Settled tile goes down by one and Invoices Settled up by one", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set: this script really pays / rejects an invoice raised for the Make Payment checks');
  const n = mpNum('MPC');
  const s0 = await invoiceState(page, n);
  test.skip(s0.status !== 'PARTIALLY_PAID', 'the invoice is not Partially Paid (run MAKEPAY-05 first)');
  const before = (await openPayables(page)).summary;
  const r = await makePaymentFlow(page, n, { mode: 'full' });
  console.log('MPC rest calls:', JSON.stringify(r.calls), '| screens:', JSON.stringify(r.screens));
  await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 120000, intervals: [3000] }).toBe('PAID');
  const s = await invoiceState(page, n);
  expect(s.paid).toBe(10);
  expect(r.calls.join(' ')).toContain('"payableAmount":5');
  const after = (await openPayables(page)).summary;
  expect(after.partiallySettledInvoices).toBe(before.partiallySettledInvoices - 1);
  expect(after.settledInvoices).toBe(before.settledInvoices + 1);
  const row = await findRow(page, n);
  expect(await openRowMenu(page, row)).toEqual(['Download']);
});
