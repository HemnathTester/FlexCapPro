import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case) LIVE: a part payment is labelled "PAID" in the history (OQ-BP-8).
test("BP-S5-TRK-03-PARTIAL-PAYMENT-HISTORY-SHOWS-THE-PART-AMOUNT The tracker of a partially paid invoice shows the amount paid so far, equal to the grid Settled Amount", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Partially Settled" }).first().click();
  await page.waitForTimeout(3000);
  const row0 = page.locator('table tbody tr').first();
  const grid = (await payRows(page))[0];
  await row0.locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible({ timeout: 15000 });
  await expect(tracker).not.toContainText('Loading', { timeout: 15000 }).catch(() => undefined);
  await page.waitForTimeout(1500);
  const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
  const paid = [...(tt.split('History')[1] ?? '').matchAll(/Amount : ([\d,]+\.\d{2})/g)].map((m) => parseAmount(m[1])).reduce((a, b) => a + b, 0);
  expect(paid, 'history ' + tt).toBe(parseAmount(grid['Settled Amount']));
});
