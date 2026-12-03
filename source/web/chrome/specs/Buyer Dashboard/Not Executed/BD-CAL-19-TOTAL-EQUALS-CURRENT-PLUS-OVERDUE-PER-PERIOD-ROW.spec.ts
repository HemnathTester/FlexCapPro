import { test, expect, openDashboard } from '../_support/dash';
// Manual: TC_CALC_CURROVERDUE_01.
test("BD-CAL-19-TOTAL-EQUALS-CURRENT-PLUS-OVERDUE-PER-PERIOD-ROW In the Period / Current / Overdue / Total table Total = Current + Overdue for each row", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: the table does not exist on the Dashboard (see BD-PAID-04).");
  await openDashboard(page);
  await expect(page.getByText('Total (Current+Overdue)')).toBeVisible();
});
