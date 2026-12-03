import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S1-SRCH-04-VERY-LONG-SEARCH-TEXT-GIVES-AN-EMPTY-GRID A 500-character search text shows an empty grid or no match without a page error, and clearing it restores the list", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openPayables(page);
  const total = (await payShowing(page)).total;
  await payFilter(page).fill('A'.repeat(500));
  await page.waitForTimeout(2200);
  expect((await page.locator('body').innerText()), 'the empty grid says so').toContain('No data available');
  expect((await payShowing(page)).total).toBe(0);
  await payFilter(page).fill('');
  await page.waitForTimeout(2000);
  expect((await payShowing(page)).total).toBe(total);
  expect(errors).toEqual([]);
});
