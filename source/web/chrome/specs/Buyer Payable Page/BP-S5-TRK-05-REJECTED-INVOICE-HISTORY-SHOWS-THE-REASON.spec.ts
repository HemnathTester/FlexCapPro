import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S5-TRK-05-REJECTED-INVOICE-HISTORY-SHOWS-THE-REASON The tracker of a REJECTED invoice shows REJECTED with its amount and the reason type", async ({ page }) => {
  await openPayables(page);
  const rows = await payRows(page);
  const idx = rows.findIndex((r) => r['Payment Status'] === 'REJECTED');
  expect(idx, 'a REJECTED invoice is on the first page').toBeGreaterThanOrEqual(0);
  const row0 = page.locator('table tbody tr').nth(idx);
  const grid = rows[idx];
  await row0.locator('button').last().click();
  const tracker = page.locator('[role=dialog]').filter({ hasText: 'Invoice Tracker' });
  await expect(tracker).toBeVisible({ timeout: 15000 });
  await expect(tracker).not.toContainText('Loading', { timeout: 15000 }).catch(() => undefined);
  await page.waitForTimeout(1500);
  const tt = (await tracker.innerText()).replace(/\s+/g, ' ');
  expect(tt).toMatch(/\d\. REJECTED ?at /);
  expect(tt).toContain('Amount : ' + grid['Invoice Amount']);
  expect(tt).toMatch(/Reason : (Rate dispute|Weight dispute|CASS shipment|Service not requested|Delivery not complete|Others)/);
});
