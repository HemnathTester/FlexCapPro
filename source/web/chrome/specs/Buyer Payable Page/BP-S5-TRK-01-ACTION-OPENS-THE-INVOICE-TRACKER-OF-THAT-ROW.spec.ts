import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case) Service: GET /auth/invoice/invoice/<number>/status-timeline.
test("BP-S5-TRK-01-ACTION-OPENS-THE-INVOICE-TRACKER-OF-THAT-ROW The Action button opens the Invoice Tracker with that row's invoice number and amount; a Pending invoice has \"No history available\"", async ({ page }) => {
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
  expect(tt.toLowerCase()).toContain('invoice number : ' + grid['Invoice Number'].toLowerCase());
  expect(tt).toContain('Invoice Amount : ' + grid['Invoice Amount']);
  expect(tt).toContain('History');
  expect(tt).toContain('No history available');
});
