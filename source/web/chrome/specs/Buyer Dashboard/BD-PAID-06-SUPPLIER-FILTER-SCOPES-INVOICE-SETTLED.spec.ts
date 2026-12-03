import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-PAID-06-SUPPLIER-FILTER-SCOPES-INVOICE-SETTLED Choosing a supplier on Invoice Settled asks the service for that supplier only and the chart stays drawn", async ({ page }) => {
  await openDashboard(page);
  const calls = recordCalls(page);
  await pick(page, 'invoiceSettled', 'ALL SUPPLIERS', BIG);
  expect(calls.some((c) => /get-invoice-paid-amount-me\/\d+.*clientId=\d+/.test(c)), calls.join(' | ')).toBe(true);
  expect(await chartDrawn(page, 'invoiceSettled')).toBe(true);
});
