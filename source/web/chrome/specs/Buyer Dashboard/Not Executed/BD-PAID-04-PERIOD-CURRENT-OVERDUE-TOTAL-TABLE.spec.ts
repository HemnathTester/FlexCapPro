import { test, expect, openDashboard } from '../_support/dash';
// Manual: TC_BPAID_TABLE_01.
test("BD-PAID-04-PERIOD-CURRENT-OVERDUE-TOTAL-TABLE The Period / Current / Overdue / Total (Current+Overdue) table is consistent", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: the Dashboard has no Period / Current / Overdue / Total (Current+Overdue) table: the only table is the Stats table (verified 2026-10-21; OQ-BD-4).");
  await openDashboard(page);
  await expect(page.getByText('Total (Current+Overdue)')).toBeVisible();
});
