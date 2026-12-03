import { test, expect, BIG, openDashboard, section, chartDrawn, pick, recordCalls } from './_support/dash';
// Manual: TC_BREJ_FILTER_01.
test("BD-REJ-02-SUPPLIER-FILTER-SCOPES-THE-REASONS Choosing a supplier in the Reject/Withdrawn block asks the service for that supplier only", async ({ page }) => {
  await openDashboard(page);
  const calls = recordCalls(page);
  await pick(page, 'rejectOrWithdrawnStake', 'ALL SUPPLIERS', BIG);
  expect(calls.some((c) => /reason-summary\?supplierId=\d+/.test(c)), 'a request for one supplier: ' + calls.join(' | ')).toBe(true);
  await expect(section(page, 'rejectOrWithdrawnStake').locator('.pill-label', { hasText: BIG })).toBeVisible();
  expect(await chartDrawn(page, 'rejectOrWithdrawnStake')).toBe(true);
});
