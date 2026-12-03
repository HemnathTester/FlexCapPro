import { test, expect, sum, round2, openDashboard, openPayables } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: Dashboard 83,029,178.13, Payables summary 83,028,108.13, sum of the grid 83,027,908.13 (the Dashboard counts 1,203 invoices, Payables 1,201).
test("BD-X-01-DASHBOARD-PENDING-TOTAL-EQUALS-THE-PAYABLES-GRID The Dashboard pending total equals the sum of the Due Amount column of Payables to the cent @known-defect", async ({ page }) => {
  const api = await openDashboard(page);
  const pay = await openPayables(page);
  const dash = api.week.data.current.combined.totalAmountPending;
  const grid = sum(pay.invoices.map((i) => i.pendingAmount));
  expect(round2(dash), 'Dashboard ' + dash + ' vs Payables grid ' + round2(grid)).toBe(round2(grid));
});
