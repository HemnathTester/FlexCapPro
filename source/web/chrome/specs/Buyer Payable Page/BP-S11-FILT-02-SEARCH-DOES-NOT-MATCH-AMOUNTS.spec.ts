import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_015. Owner request 2026-10-23: check every filter and the page navigation. LIVE: the box does not search amounts (OQ-BP-11).
test("BP-S11-FILT-02-SEARCH-DOES-NOT-MATCH-AMOUNTS Typing an amount as shown (\"10,000\") finds nothing: amounts are not searched", async ({ page }) => {
  await openPayables(page);
  await payFilter(page).fill('10,000');
  await page.waitForTimeout(2500);
  expect((await page.locator('body').innerText()), 'amounts are not searched').toContain('No data available');
  expect((await payShowing(page)).total).toBe(0);
});
