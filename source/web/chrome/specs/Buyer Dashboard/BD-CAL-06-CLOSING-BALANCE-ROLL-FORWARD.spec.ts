import { test, expect, openDashboard, statsTable, rawOf } from './_support/dash';
// Manual: TC_CALC_PERIOD_ROLLFWD_01. The exact formula (does Invoice Rejected or Settled Offline also count?) is for the BA to confirm; both are 0 in these periods.
test("BD-CAL-06-CLOSING-BALANCE-ROLL-FORWARD In both periods Closing = Opening + New Invoices - Invoice Paid - Invoice Withdrawn - Credit Note", async ({ page }) => {
  await openDashboard(page);
  const rows = await statsTable(page);
  for (const r of rows.slice(0, 2)) {
    const v = r.cells.map(rawOf);
    const [open, added, paid, , withdrawn, , credit, close] = v;
    expect(Math.abs(open + added - paid - withdrawn - credit - close), r.label + ': ' + v.join(' | ')).toBeLessThanOrEqual(0.01);
  }
});
