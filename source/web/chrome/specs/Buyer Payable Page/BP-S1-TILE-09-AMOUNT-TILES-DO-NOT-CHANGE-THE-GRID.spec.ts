import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case) LIVE: both tiles show a pointer cursor but do nothing (OQ-BP-7).
test("BP-S1-TILE-09-AMOUNT-TILES-DO-NOT-CHANGE-THE-GRID Clicking the Amount Received or Pending Amount tile leaves the grid and the \"Showing\" label as they are (they are not filters)", async ({ page }) => {
  await openPayables(page);
  const before = { showing: await payShowing(page), first: (await payRows(page))[0]['Invoice Number'] };
  for (const label of ['Amount Received', 'Pending Amount']) {
    await page.locator('.custom-metric-card').filter({ hasText: label }).first().click();
    await page.waitForTimeout(1800);
    expect(await payShowing(page), label).toEqual(before.showing);
    expect((await payRows(page))[0]['Invoice Number'], label).toBe(before.first);
  }
});
