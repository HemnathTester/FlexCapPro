import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-FILT-03-SEARCH-IS-CLEARED-OR-KEPT-WHEN-A-TILE-IS-CLICKED After searching, clicking a tile gives a grid that is consistent: every row matches the tile and the \"Showing\" total equals the rows of that tile", async ({ page }) => {
  await openPayables(page);
  await payFilter(page).fill('Invoicee_00');
  await page.waitForTimeout(2200);
  await page.locator('.custom-metric-card').filter({ hasText: 'Offline Settled' }).first().click();
  await page.waitForTimeout(3000);
  const s = await payShowing(page);
  const rows = await payRows(page);
  test.info().annotations.push({ type: 'observed', description: 'search box now: "' + (await payFilter(page).inputValue()) + '", showing ' + JSON.stringify(s) });
  for (const r of rows) expect(r['Payment Status'], r['Invoice Number']).toBe('PAID OFFLINE');
  expect(rows.length).toBe(Math.min(10, s.total));
});
