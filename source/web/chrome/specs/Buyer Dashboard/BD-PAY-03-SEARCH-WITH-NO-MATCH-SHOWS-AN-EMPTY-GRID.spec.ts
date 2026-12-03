import { test, expect, openPayables, payFilter } from './_support/dash';
// Manual: TC_PAY_SEARCH_02.
test("BD-PAY-03-SEARCH-WITH-NO-MATCH-SHOWS-AN-EMPTY-GRID A value that matches nothing leaves an empty grid and no error", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openPayables(page);
  await payFilter(page).fill('ZZZ999');
  await page.waitForTimeout(2200);
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(body).toMatch(/Showing 0 to 0 of 0|No (records|data|invoices)/i);
  expect(errors).toEqual([]);
});
