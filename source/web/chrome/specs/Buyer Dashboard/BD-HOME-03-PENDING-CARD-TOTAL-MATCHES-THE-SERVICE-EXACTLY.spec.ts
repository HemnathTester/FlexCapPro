import { test, expect, round2, openDashboard } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-HOME-03-PENDING-CARD-TOTAL-MATCHES-THE-SERVICE-EXACTLY The exact Pending Amount till Date total of the service equals its Over Due + Within Due parts", async ({ page }) => {
  const api = await openDashboard(page);
  const c = api.week.data.current.combined;
  expect(round2(c.totalOverdueAmount + c.totalWithinDueAmount)).toBe(round2(c.totalAmountPending));
  expect(round2(c.totalPendingWithinThreshold + c.totalPendingAfterThreshold)).toBe(round2(c.totalAmountPending));
});
