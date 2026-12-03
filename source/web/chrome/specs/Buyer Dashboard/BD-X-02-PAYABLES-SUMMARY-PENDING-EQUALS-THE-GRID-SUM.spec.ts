import { test, expect, sum, round2, openPayables } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: the summary is 200.00 higher than the grid sum, exactly the disputed amount (two DISPUTED invoices of 100.00), so the disputed amount looks counted twice.
test("BD-X-02-PAYABLES-SUMMARY-PENDING-EQUALS-THE-GRID-SUM The Pending Amount of the Payables summary equals the sum of the Due Amount column to the cent @known-defect", async ({ page }) => {
  const pay = await openPayables(page);
  const grid = sum(pay.invoices.map((i) => i.pendingAmount));
  expect(round2(pay.summary.totalAmountPending), 'summary vs grid sum ' + round2(grid)).toBe(round2(grid));
});
