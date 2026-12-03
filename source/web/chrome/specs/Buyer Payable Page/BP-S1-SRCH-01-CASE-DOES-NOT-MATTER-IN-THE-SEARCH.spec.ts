import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S1-SRCH-01-CASE-DOES-NOT-MATTER-IN-THE-SEARCH Searching \"invoicee_0025\" in lower case finds the invoice Invoicee_0025", async ({ page }) => {
  await openPayables(page);
  const total = (await payShowing(page)).total;
  await payFilter(page).fill('invoicee_0025');
  await page.waitForTimeout(2200);
  const rows = await payRows(page);
  expect(rows.map((r) => r['Invoice Number'].toLowerCase())).toContain('invoicee_0025');
});
