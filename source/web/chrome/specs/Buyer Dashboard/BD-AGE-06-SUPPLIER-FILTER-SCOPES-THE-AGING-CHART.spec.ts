import { test, expect, BIG, openDashboard, chartDrawn, pick, recordCalls } from './_support/dash';
// Manual: TC_BAGE_FILTER_01.
test("BD-AGE-06-SUPPLIER-FILTER-SCOPES-THE-AGING-CHART Choosing a supplier on Invoice Aging asks the service for that supplier only", async ({ page }) => {
  await openDashboard(page);
  const calls = recordCalls(page);
  await pick(page, 'invoiceAgingByDays', 'ALL SUPPLIERS', BIG);
  expect(calls.some((c) => /get-overdue-aging-by-me\/\d+\/PENDING\/[1-9]\d*\/30\/3/.test(c)), calls.join(' | ')).toBe(true);
  expect(await chartDrawn(page, 'invoiceAgingByDays')).toBe(true);
});
