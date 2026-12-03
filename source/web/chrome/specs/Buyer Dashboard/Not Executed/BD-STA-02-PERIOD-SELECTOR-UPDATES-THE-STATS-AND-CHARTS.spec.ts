import { test, expect, openDashboard } from '../_support/dash';
// Manual: TC_BDASH_STATS_02.
test("BD-STA-02-PERIOD-SELECTOR-UPDATES-THE-STATS-AND-CHARTS Changing the period (Last 7 Days / Last 1 Year / All Years) updates the Stats table and both distribution charts", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: the Dashboard has no period selector: \"Last 7 Days\" is a fixed label on the Stats table and on both distribution charts (verified 2026-10-21; OQ-BD-1).");
  await openDashboard(page);
  await expect(page.locator('#statistics select, #statistics .pill-btn, #invoiceDistribution .pill-btn'), 'a period selector exists').toHaveCount(1);
});
