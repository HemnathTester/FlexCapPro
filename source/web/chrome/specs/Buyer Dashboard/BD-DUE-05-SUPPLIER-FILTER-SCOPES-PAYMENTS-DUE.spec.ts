import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-DUE-05-SUPPLIER-FILTER-SCOPES-PAYMENTS-DUE Choosing a supplier on Payments Due asks the service for that supplier only and the chart stays drawn", async ({ page }) => {
  await openDashboard(page);
  const calls = recordCalls(page);
  await pick(page, 'paymentDue', 'ALL SUPPLIERS', BIG);
  expect(calls.some((c) => /upcoming-payments\/\d+.*clientId=\d+/.test(c)), calls.join(' | ')).toBe(true);
  expect(await chartDrawn(page, 'paymentDue')).toBe(true);
});
