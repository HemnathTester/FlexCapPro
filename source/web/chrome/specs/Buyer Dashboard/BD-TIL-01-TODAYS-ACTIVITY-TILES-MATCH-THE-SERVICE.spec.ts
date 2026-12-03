import { test, expect, near, openDashboard, tileOf } from './_support/dash';
// Manual: TC_BDASH_TILES_01. Today the account has no activity, so every value is 0; the service mapping of the Credit Note tile (totalAmountDiscounted) is an assumption.
test("BD-TIL-01-TODAYS-ACTIVITY-TILES-MATCH-THE-SERVICE The four Today’s Activity tiles show non-negative values equal to what the statistics service returns for today", async ({ page }) => {
  const api = await openDashboard(page);
  const r = api.today.data.current.raisedInRange;
  const expected: Record<string, number> = { 'Paid Amount': r.totalAmountSettled, 'Invoice Withdrawn': r.totalAmountWithdrawn, 'Invoice Rejected': r.totalAmountRejected, 'Credit Note': r.totalAmountDiscounted };
  for (const [label, want] of Object.entries(expected)) {
    const v = await tileOf(page, label);
    expect(v, label + ' is not negative').toBeGreaterThanOrEqual(0);
    expect(near(v, want), label + ' shows ' + v + ', the service says ' + want).toBe(true);
  }
});
