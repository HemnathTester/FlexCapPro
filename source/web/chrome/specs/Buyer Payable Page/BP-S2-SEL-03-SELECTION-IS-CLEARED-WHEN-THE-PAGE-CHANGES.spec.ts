import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case) LIVE: the selection never survives a page change (OQ-BP-9).
test("BP-S2-SEL-03-SELECTION-IS-CLEARED-WHEN-THE-PAGE-CHANGES A ticked invoice is un-ticked when the Buyer moves to another page and INVOICE REJECT / DOWNLOAD disappear with it", async ({ page }) => {
  await openPayables(page);
  await page.locator('table tbody input[type=checkbox]').first().check();
  await expect(page.locator('button', { hasText: 'INVOICE REJECT' }).first()).toBeVisible();
  await page.locator('.page-nav-btn').nth(2).click();
  await page.waitForTimeout(2200);
  expect(await page.locator('table tbody input[type=checkbox]:checked').count()).toBe(0);
  await expect(page.locator('button', { hasText: 'INVOICE REJECT' })).toHaveCount(0);
  await page.locator('.page-nav-btn').nth(1).click();
  await page.waitForTimeout(2200);
  expect(await page.locator('table tbody input[type=checkbox]:checked').count(), 'and it is not restored when coming back').toBe(0);
});
