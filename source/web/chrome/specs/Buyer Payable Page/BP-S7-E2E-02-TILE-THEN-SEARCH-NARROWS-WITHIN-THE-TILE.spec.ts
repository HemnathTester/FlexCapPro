import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra (end to end). Page-level gap review 2026-10-23 (no manual case)
test("BP-S7-E2E-02-TILE-THEN-SEARCH-NARROWS-WITHIN-THE-TILE Choosing the Outstanding tile and then searching \"INVOICEE_04\" lists only Pending invoices whose number contains it; clearing the search returns to the whole tile", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: "Outstanding Invoices" }).first().click();
  await page.waitForTimeout(3000);
  const tileTotal = (await payShowing(page)).total;
  await payFilter(page).fill('INVOICEE_04');
  await page.waitForTimeout(2200);
  const rows = await payRows(page);
  expect(rows.length).toBeGreaterThan(0);
  for (const r of rows) { expect(r['Payment Status']).toBe('PENDING'); expect(r['Invoice Number'].toUpperCase()).toContain('INVOICEE_04'); }
  await payFilter(page).fill('');
  await page.waitForTimeout(2200);
  expect((await payShowing(page)).total).toBe(tileTotal);
});
