import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_020. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-NAV-02-LAST-PAGE-DISABLES-NEXT-AND-LAST On the last page the next and last buttons are disabled, the previous and first buttons work, and \"Showing\" ends at the total", async ({ page }) => {
  const pay = await openPayables(page);
  const nav = page.locator('.page-nav-btn');
  await nav.nth(3).click();
  await page.waitForTimeout(2500);
  const total = pay.invoices.length;
  expect((await payShowing(page)).to).toBe(total);
  await expect(nav.nth(2), 'next is off on the last page').toBeDisabled();
  await expect(nav.nth(3), 'last is off on the last page').toBeDisabled();
  await expect(nav.nth(0)).toBeEnabled();
  await expect(nav.nth(1)).toBeEnabled();
});
