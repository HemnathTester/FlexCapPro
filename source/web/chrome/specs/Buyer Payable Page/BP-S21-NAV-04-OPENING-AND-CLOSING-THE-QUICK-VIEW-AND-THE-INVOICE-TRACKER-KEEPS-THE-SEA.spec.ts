import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAYABLES, BEYOND } from './_support/payable';

// Manual: extra (gap review 2026-10-30). Read only; nothing is paid, rejected or changed.
test("BP-S21-NAV-04-OPENING-AND-CLOSING-THE-QUICK-VIEW-AND-THE-INVOICE-TRACKER-KEEPS-THE-SEA Opening and closing the Quick View and the Invoice Tracker keeps the search text, the tile and the page of the list", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Overdue Invoices' }).first().click();
  await page.waitForTimeout(2000);
  await page.locator('.page-nav-btn').nth(2).click();
  await page.waitForTimeout(2000);
  const before = await payShowing(page);
  const first = (await payRows(page))[0]['Invoice Number'];
  const row = page.locator('table tbody tr').first();
  await row.locator('td').nth(1).locator('span, a').first().click();
  const quick = page.locator('.quickview-dialog-wrapper');
  await expect(quick).toBeVisible({ timeout: 15000 });
  await quick.getByRole('button', { name: 'Close' }).click();
  await expect(quick).toHaveCount(0);
  await row.locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible({ timeout: 15000 });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(1200);
  expect(await payShowing(page)).toEqual(before);
  expect((await payRows(page))[0]['Invoice Number']).toBe(first);
});
