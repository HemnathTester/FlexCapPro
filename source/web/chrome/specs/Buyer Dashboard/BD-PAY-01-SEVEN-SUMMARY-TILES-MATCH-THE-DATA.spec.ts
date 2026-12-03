import { test, expect, near, openPayables, payTile } from './_support/dash';
// Manual: TC_PAY_TILES_01.
test("BD-PAY-01-SEVEN-SUMMARY-TILES-MATCH-THE-DATA The seven Payables tiles show the counts and amounts of the data", async ({ page }) => {
  const pay = await openPayables(page);
  const s = pay.summary;
  const want: [string, number][] = [['Invoices Settled', s.settledInvoices], ['Partially Settled', s.partiallySettledInvoices], ['Offline Settled', s.offlineSettledInvoices], ['Outstanding Invoices', s.pendingInvoices], ['Overdue Invoices', s.overdueInvoices]];
  for (const [label, n] of want) expect(await payTile(page, label), label).toBe(n);
  expect(near(await payTile(page, 'Amount Received'), s.totalAmountPaid), 'Amount Received').toBe(true);
  expect(near(await payTile(page, 'Pending Amount'), s.totalAmountPending), 'Pending Amount').toBe(true);
});
