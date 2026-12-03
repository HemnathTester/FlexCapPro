import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_020. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-NAV-03-FIRST-PAGE-DISABLES-FIRST-AND-PREVIOUS On the first page the first and previous buttons are disabled and next / last work", async ({ page }) => {
  await openPayables(page);
  const nav = page.locator('.page-nav-btn');
  await expect(nav.nth(0)).toBeDisabled();
  await expect(nav.nth(1)).toBeDisabled();
  await expect(nav.nth(2)).toBeEnabled();
  await expect(nav.nth(3)).toBeEnabled();
});
