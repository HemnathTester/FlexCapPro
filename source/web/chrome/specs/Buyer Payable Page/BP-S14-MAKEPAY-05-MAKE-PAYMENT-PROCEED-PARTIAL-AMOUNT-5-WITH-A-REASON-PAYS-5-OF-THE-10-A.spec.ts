import { test, expect, openPayables, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, pickInvoice, withinThreshold, pastThreshold, MENU_ALL, mpNum, MP_PREFIX, invoiceState, invoiceData, payFilter, payRows, parseAmount } from './_support/payable';

// Manual: extra. Page-level review 2026-10-26 (Action column > three-dot menu). REAL ACTION on an invoice raised for this purpose (owner approved 2026-10-26); runs once per invoice.
test("BP-S14-MAKEPAY-05-MAKE-PAYMENT-PROCEED-PARTIAL-AMOUNT-5-WITH-A-REASON-PAYS-5-OF-THE-10-A Make Payment > Proceed > Partial Amount 5 with a reason pays 5 of the 10 AED invoice: it becomes PARTIALLY PAID with 5 paid, 5 due, and the Partially Settled tile goes up by one", async ({ page }) => {
  test.setTimeout(6 * 60 * 1000);
  test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set: this script really pays / rejects an invoice raised for the Make Payment checks');
  const n = mpNum('MPC');
  const s0 = await invoiceState(page, n);
  test.skip(s0.status !== 'PENDING', 'the invoice is not Pending any more');
  const before = (await openPayables(page)).summary;
  const r = await makePaymentFlow(page, n, { mode: 'partial', amount: '5', reason: 'QA partial payment of five dirham' });
  console.log('MPC partial calls:', JSON.stringify(r.calls), '| screens:', JSON.stringify(r.screens));
  await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 120000, intervals: [3000] }).toBe('PARTIALLY_PAID');
  const s = await invoiceState(page, n);
  expect(s.paid).toBe(5);
  expect(s.pending).toBe(5);
  expect(r.calls.join(' ')).toContain('"payableAmount":5');
  const after = (await openPayables(page)).summary;
  expect(after.partiallySettledInvoices).toBe(before.partiallySettledInvoices + 1);
  const row = await findRow(page, n);
  const cells = (await payRows(page)).find((x) => x['Invoice Number'] === n)!;
  expect(cells['Payment Status']).toBe('PARTIALLY PAID');
  expect(parseAmount(cells['Settled Amount'])).toBe(5);
  expect(parseAmount(cells['Due Amount'])).toBe(5);
  expect(await openRowMenu(page, row)).toEqual(['Make Payment', 'Download']);
});
