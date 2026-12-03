import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_019. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-NAV-01-CLICKING-A-PAGE-NUMBER-JUMPS-TO-THAT-PAGE Clicking page number 3 shows rows 21 to 30 and marks 3 as the active page", async ({ page }) => {
  const pay = await openPayables(page);
  await page.locator('.page-number-btn').filter({ hasText: /^\s*3\s*$/ }).first().click();
  await page.waitForTimeout(2200);
  expect(await payShowing(page)).toMatchObject({ from: 21, to: 30, total: pay.invoices.length });
  await expect(page.locator('.page-number-btn.active')).toHaveText(/\s*3\s*/);
  expect((await payRows(page)).length).toBe(10);
});
