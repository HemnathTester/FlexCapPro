import { test, expect, round2, openDashboard } from './_support/dash';
// Manual: TC_CALC_SETTLEDSPLIT_01. The manual example (10,925,670.92 vs 10,928,670.92) does not match this account; here the split adds up exactly.
test("BD-CAL-18-SETTLED-AMOUNT-SPLIT-HOLDS-IN-EVERY-QUARTER Settled Amount = Settled Before Due + Settled After Due in every quarter and for all quarters", async ({ page }) => {
  const api = await openDashboard(page);
  for (const [k, v] of Object.entries<any>(api.spend.data.creditReview['2026'])) expect(round2(v.settledWithinDue + v.settledAfterDue), k).toBe(round2(v.amount));
});
