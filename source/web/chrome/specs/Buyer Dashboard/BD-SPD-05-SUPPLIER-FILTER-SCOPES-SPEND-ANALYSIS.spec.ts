import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-SPD-05-SUPPLIER-FILTER-SCOPES-SPEND-ANALYSIS Choosing a supplier on Spend Analysis asks the service for that supplier only and the chart stays drawn", async ({ page }) => {
  await openDashboard(page);
  const calls = recordCalls(page);
  await pick(page, 'creditReview', 'ALL SUPPLIERS', BIG);
  expect(calls.some((c) => /credit-review\?supplierBusinessId=\d+/.test(c)), calls.join(' | ')).toBe(true);
  expect(await chartDrawn(page, 'creditReview')).toBe(true);
});
