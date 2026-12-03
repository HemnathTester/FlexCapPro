import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_015. Owner request 2026-10-23: check every filter and the page navigation. LIVE: the box does not search dates (OQ-BP-11).
test("BP-S11-FILT-01-SEARCH-DOES-NOT-MATCH-DATES Typing a due date exactly as shown (\"22-Aug-2026\") finds nothing: the search box covers supplier, invoice number and status only", async ({ page }) => {
  await openPayables(page);
  await payFilter(page).fill('22-Aug-2026');
  await page.waitForTimeout(2500);
  expect((await page.locator('body').innerText()), 'dates are not searched').toContain('No data available');
  expect((await payShowing(page)).total).toBe(0);
});
