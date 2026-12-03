import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S5-TRK-02-PAID-INVOICE-HISTORY-SHOWS-THE-FULL-PAYMENT The tracker of a PAID invoice lists one PAID entry with a date and time and the full invoice amount", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Invoices Settled" }).first().click();
  await page.waitForTimeout(3000);
  const row0 = page.locator('table tbody tr').first();
  const grid = (await payRows(page))[0];
  await row0.locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible({ timeout: 15000 });
  await expect(tracker).not.toContainText('Loading', { timeout: 15000 }).catch(() => undefined);
  await page.waitForTimeout(1500);
  const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
  expect(grid['Payment Status']).toBe('PAID');
  expect(tt).toMatch(/1\. PAID ?at \d{2}-[A-Z][a-z]{2}-\d{4}, \d{2}:\d{2}:\d{2}/);
  expect(tt).toContain('Amount : ' + grid['Invoice Amount']);
});
