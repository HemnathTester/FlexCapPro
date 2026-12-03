import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra.
test("BP-S1-TILE-08-CLICKING-A-TILE-AGAIN-OR-ANOTHER-TILE-CHANGES-THE-FILTER Clicking a second tile replaces the first filter (Settled then Outstanding shows only PENDING rows)", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Invoices Settled' }).first().click();
  await page.waitForTimeout(2500);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(2500);
  for (const r of await payRows(page)) expect(r['Payment Status']).toMatch(/^PENDING/);
});
