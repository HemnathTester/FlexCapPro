import { test, expect, openDashboard, section } from '../_support/dash';
// Manual: TC_BSPEND_DETAILS_01.
test("BD-SPD-04-ALL-DETAILS-OPENS-THE-SPEND-BREAKDOWN All Details on Spend Analysis opens the full spend breakdown", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: the Spend Analysis block has no \"All Details\" link (only Invoice Settled and Payments Due have one; verified 2026-10-21).");
  await openDashboard(page);
  await expect(section(page, 'creditReview').getByText('All Details')).toBeVisible();
});
