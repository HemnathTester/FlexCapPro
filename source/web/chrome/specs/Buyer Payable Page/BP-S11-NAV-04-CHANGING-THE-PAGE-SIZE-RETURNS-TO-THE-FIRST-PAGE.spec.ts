import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-NAV-04-CHANGING-THE-PAGE-SIZE-RETURNS-TO-THE-FIRST-PAGE After going to page 3, choosing another page size shows the first page of that size", async ({ page }) => {
  await openPayables(page);
  await page.locator('.page-number-btn').filter({ hasText: /^\s*3\s*$/ }).first().click();
  await page.waitForTimeout(2000);
  await page.locator('select.entries-dropdown').selectOption('20');
  await page.waitForTimeout(3000);
  expect((await payShowing(page)).from, 'back on the first page').toBe(1);
});
