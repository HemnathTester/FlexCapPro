import { test, expect, makePaymentFlow, mpNum, MP_PREFIX, invoiceState } from './_support/payable';

// Manual: extra (Action column > three-dot menu > Make Payment). REAL PAYMENT of one fresh invoice with the saved Geidea test card (owner approved 2026-10-26). Runs once per invoice: BP_MP_PREFIX=<QAB + stamp>.
test("BP-S14-MAKEPAY-04-MAKE-PAYMENT-PROCEED-PAYS-THE-INVOICE-WITH-THE-SAVED-CARD Make Payment from the three-dot menu of a Pending invoice within its threshold, Proceed, Pay full amount: the saved card is charged and the invoice becomes PAID", async ({ page }) => {
  test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set: this script really pays one invoice');
  test.setTimeout(6 * 60 * 1000);
  const n = mpNum('MPA');
  const before = await invoiceState(page, n);
  test.skip(before.status !== 'PENDING', 'the invoice is not Pending any more');
  const r = await makePaymentFlow(page, n, { mode: 'full' });
  console.log('MPA calls:', JSON.stringify(r.calls), '| screens:', JSON.stringify(r.screens), '| frames:', JSON.stringify(r.frames), '| url:', r.url);
  await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 120000, intervals: [3000] }).toBe('PAID');
  expect((await invoiceState(page, n)).paid).toBe(10);
});
