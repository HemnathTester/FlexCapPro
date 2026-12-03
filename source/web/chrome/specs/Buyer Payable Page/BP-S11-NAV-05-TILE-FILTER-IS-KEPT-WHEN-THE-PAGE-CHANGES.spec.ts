import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-NAV-05-TILE-FILTER-IS-KEPT-WHEN-THE-PAGE-CHANGES With the Outstanding tile chosen, moving to page 2 and back keeps the Pending-only filter and the total", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const total = (await payShowing(page)).total;
  const nav = page.locator('.page-nav-btn');
  await nav.nth(2).click();
  await page.waitForTimeout(2200);
  expect(await payShowing(page)).toMatchObject({ from: 11, to: 20, total });
  for (const r of await payRows(page)) expect(r['Payment Status']).toMatch(/^PENDING/);
  await nav.nth(1).click();
  await page.waitForTimeout(2200);
  expect(await payShowing(page)).toMatchObject({ from: 1, to: 10, total });
  for (const r of await payRows(page)) expect(r['Payment Status']).toMatch(/^PENDING/);
});
