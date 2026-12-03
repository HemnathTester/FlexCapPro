import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-NAV-06-LAST-PAGE-OF-A-TILE-ENDS-AT-ITS-TOTAL The last page of the Outstanding tile ends exactly at its total and holds only Pending rows", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const total = (await payShowing(page)).total;
  await page.locator('.page-nav-btn').nth(3).click();
  await page.waitForTimeout(2500);
  const s = await payShowing(page);
  expect(s.to).toBe(total);
  expect(s.from).toBe(Math.floor((total - 1) / 10) * 10 + 1);
  expect((await payRows(page)).length).toBe(total - s.from + 1);
  for (const r of await payRows(page)) expect(r['Payment Status']).toMatch(/^PENDING/);
});
