import { test, expect, openPayables, makePaymentFlow, invoiceState, statsFor, payTile, near, round2, ymd, payFilter } from './_support/payable';

// Manual: extra (what a payment changes on the Payables tiles and the Dashboard). REAL PAYMENT of one Pending invoice within its threshold (owner approved paying test invoices). Runs once per invoice: BP_FX_INVOICE=<invoice number>.
test("BP-S18-FX-01-MAKE-PAYMENT-MOVES-THE-AMOUNT-TILES-AND-THE-DASHBOARD-BY-THE-AMOUNT-PAID After Make Payment of 10 AED the Amount Received total goes up by 10, the Pending Amount total down by 10, the tiles show the new totals, the Dashboard stats agree and the tracker lists the payment", async ({ page }) => {
  const n = process.env.BP_FX_INVOICE ?? '';
  test.skip(!n, 'BP_FX_INVOICE is not set: this script really pays one Pending invoice');
  test.setTimeout(8 * 60 * 1000);
  const s0 = await invoiceState(page, n);
  test.skip(s0.status !== 'PENDING', 'the invoice is not Pending any more (' + s0.status + ')');
  const from = ymd(new Date(Date.now() - 86400000)), to = ymd(new Date(Date.now() + 86400000));
  const before = (await openPayables(page)).summary;
  const dashBefore = (await statsFor(page, from, to)).data.current.combined;
  const r = await makePaymentFlow(page, n, { mode: 'full' });
  console.log('FX-01 calls:', JSON.stringify(r.calls));
  await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 120000, intervals: [3000] }).toBe('PAID');
  const after = (await openPayables(page)).summary;
  expect(round2(after.totalAmountPaid - before.totalAmountPaid), 'Amount Received moves by the amount paid').toBe(10);
  expect(round2(before.totalAmountPending - after.totalAmountPending), 'Pending Amount moves by the amount paid').toBe(10);
  expect(after.settledInvoices).toBe(before.settledInvoices + 1);
  expect(after.pendingInvoices).toBe(before.pendingInvoices - 1);
  expect(near(await payTile(page, 'Amount Received'), after.totalAmountPaid), 'tile shows the new Amount Received').toBe(true);
  expect(near(await payTile(page, 'Pending Amount'), after.totalAmountPending), 'tile shows the new Pending Amount').toBe(true);
  const dashAfter = (await statsFor(page, from, to)).data.current.combined;
  expect(round2(dashAfter.totalAmountSettled - dashBefore.totalAmountSettled), 'Dashboard Amount Settled moves by the amount paid').toBe(10);
  expect(round2(dashBefore.totalAmountPending - dashAfter.totalAmountPending), 'Dashboard Amount Pending moves by the amount paid').toBe(10);
  await payFilter(page).fill(n);
  const row = page.locator('table tbody tr', { hasText: n }).first();
  await expect(row).toBeVisible({ timeout: 20000 });
  await row.locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible({ timeout: 15000 });
  await page.waitForTimeout(2500);
  const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
  expect(tt).toContain('Invoice Number : ' + n);
  expect(tt).toMatch(/PAID/);
  expect(tt).toContain('10.00');
});
