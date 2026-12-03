import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_015. The earlier mapping of TC_PAY_015 to BD-PAY-02 was loose: BD-PAY-02 searches an invoice number and a supplier, not a status word.
test("BP-S1-SRCH-02-SEARCH-BY-STATUS-WORD-LISTS-ONLY-THAT-STATUS Searching the word PARTIALLY lists only PARTIALLY PAID invoices", async ({ page }) => {
  await openPayables(page);
  const total = (await payShowing(page)).total;
  await payFilter(page).fill('PARTIALLY');
  await page.waitForTimeout(2200);
  const rows = await payRows(page);
  expect(rows.length).toBeGreaterThan(0);
  for (const r of rows) expect(r['Payment Status'], r['Invoice Number']).toMatch(/PARTIALLY/);
});
