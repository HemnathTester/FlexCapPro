import { test, expect, round2, openDashboard } from './_support/dash';
// Manual: TC_BSPEND_SETTLED_01.
test("BD-SPD-02-SETTLED-AMOUNT-IS-BEFORE-PLUS-AFTER-DUE Settled Amount equals Settled Before Due plus Settled After Due", async ({ page }) => {
  const api = await openDashboard(page);
  const cr = api.spend.data.creditReview['2026'];
  for (const [k, v] of Object.entries<any>(cr)) expect(round2(v.settledWithinDue + v.settledAfterDue), k).toBe(round2(v.amount));
});
