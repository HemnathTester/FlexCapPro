import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_012. LIVE: the columns do not change with the tile (the manual says they change with a status-specific tab: OQ-BP-1).
test("BP-S1-COLS-01-SAME-COLUMNS-FOR-EVERY-TILE The grid keeps the same 18 columns for every tile (the manual expects status-specific columns)", async ({ page }) => {
  await openPayables(page);
  const heads = async () => (await page.locator('table thead th').allInnerTexts()).map((h) => h.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const base = await heads();
  for (const h of PAY_COLUMNS) expect(base, h).toContain(h);
  for (const label of ['Invoices Settled', 'Partially Settled', 'Offline Settled', 'Outstanding Invoices', 'Overdue Invoices']) {
    await page.locator('.custom-metric-card').filter({ hasText: label }).first().click();
    await page.waitForTimeout(1800);
    expect(await heads(), 'columns after ' + label).toEqual(base);
  }
});
