import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-NAV-07-PAGING-INSIDE-A-SEARCH-STAYS-INSIDE-THE-SEARCH A search that matches more than ten invoices (INVOICEE_00) can be paged: page 2 shows rows 11 to 20 that all still match, and the total follows the search", async ({ page }) => {
  await openPayables(page);
  await payFilter(page).fill('INVOICEE_00');
  await page.waitForTimeout(2500);
  const s1 = await payShowing(page);
  expect(s1.total, 'the search matches more than ten invoices').toBeGreaterThan(10);
  await page.locator('.page-nav-btn').nth(2).click();
  await page.waitForTimeout(2200);
  const s2 = await payShowing(page);
  expect(s2).toMatchObject({ from: 11, total: s1.total });
  for (const r of await payRows(page)) expect(r['Invoice Number'].toUpperCase()).toContain('INVOICEE_00');
});
