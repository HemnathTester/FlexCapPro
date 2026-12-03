import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S5-TRK-07-TRACKER-CLOSES-WITH-ESC-AND-ITS-CLOSE-ICON-HAS-A-NAME The tracker closes with Esc and its close icon has an accessible name @known-defect", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const row0 = page.locator('table tbody tr').first();
  const grid = (await payRows(page))[0];
  await row0.locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible({ timeout: 15000 });
  await expect(tracker).not.toContainText('Loading', { timeout: 15000 }).catch(() => undefined);
  await page.waitForTimeout(1500);
  const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
  const name = (await tracker.locator('.tracker-close-btn').getAttribute('aria-label')) ?? (await tracker.locator('.tracker-close-btn').getAttribute('title')) ?? '';
  expect(name, 'the close icon has a name').not.toBe('');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(800);
  expect(await tracker.count(), 'closed with Esc').toBe(0);
});
