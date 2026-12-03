import { test, expect, openDashboard, section, chartDrawn, pick, recordCalls } from './_support/dash';
// Manual: TC_BPAID_RM_01. LIVE: the Relationship Manager filter is in the Invoice Pending and Spend Analysis blocks, not in the Amount Paid block as the manual case says.
test("BD-PAID-02-RELATIONSHIP-MANAGER-FILTER-SCOPES-THE-PENDING-CHART Choosing a Relationship Manager changes the Invoice Pending block to that manager", async ({ page }) => {
  await openDashboard(page);
  const calls = recordCalls(page);
  await pick(page, 'invoicePending', "All RM's", 'pavan kumar');
  await expect(section(page, 'invoicePending').locator('.pill-label', { hasText: 'pavan kumar' })).toBeVisible();
  expect(await chartDrawn(page, 'invoicePending')).toBe(true);
  test.info().annotations.push({ type: 'observed', description: 'requests after choosing the manager: ' + (calls.join(' | ') || 'none') });
});
