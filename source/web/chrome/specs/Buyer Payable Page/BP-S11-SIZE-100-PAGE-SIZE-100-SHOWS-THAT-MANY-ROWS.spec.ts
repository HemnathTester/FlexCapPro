import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_018. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-SIZE-100-PAGE-SIZE-100-SHOWS-THAT-MANY-ROWS Choosing 100 rows per page shows \"Showing 1 to 100\" and really draws 100 rows @known-defect", async ({ page }) => {
  const pay = await openPayables(page);
  const total = pay.invoices.length;
  await page.locator('select.entries-dropdown').selectOption("100");
  await page.waitForTimeout(3500);
  const shown = await payShowing(page);
  expect(shown).toMatchObject({ from: 1, to: Math.min(100, total), total });
  await expect.poll(() => page.locator('table tbody tr').count(), { timeout: 15000, message: 'the grid draws ' + Math.min(100, total) + ' rows' }).toBe(Math.min(100, total));
});
