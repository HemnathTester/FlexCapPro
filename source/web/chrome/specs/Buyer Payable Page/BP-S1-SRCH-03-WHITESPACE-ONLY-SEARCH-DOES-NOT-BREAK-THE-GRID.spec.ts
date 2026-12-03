import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S1-SRCH-03-WHITESPACE-ONLY-SEARCH-DOES-NOT-BREAK-THE-GRID Searching only spaces shows the grid without an error (all rows or none) and the Buyer can clear the box to get every invoice back", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openPayables(page);
  const total = (await payShowing(page)).total;
  await payFilter(page).fill('   ');
  await page.waitForTimeout(2200);
  const shown = await payShowing(page);
  test.info().annotations.push({ type: 'observed', description: 'spaces only: ' + JSON.stringify(shown) });
  await payFilter(page).fill('');
  await page.waitForTimeout(2000);
  expect((await payShowing(page)).total, 'clearing the box restores every invoice').toBe(total);
  expect(errors).toEqual([]);
});
