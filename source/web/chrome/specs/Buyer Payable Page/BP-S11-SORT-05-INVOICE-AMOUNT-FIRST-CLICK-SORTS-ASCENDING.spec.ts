import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-SORT-05-INVOICE-AMOUNT-FIRST-CLICK-SORTS-ASCENDING Clicking the Invoice Amount heading orders the shown rows from the smallest amount to the largest", async ({ page }) => {
  await openPayables(page);
  await page.locator('table thead th').filter({ hasText: 'Invoice Amount' }).first().click();
  await page.waitForTimeout(2500);
  const a = (await payRows(page)).map((r) => parseAmount(r['Invoice Amount']));
  expect(a.every((v, i) => i === 0 || v >= a[i - 1]), 'ascending: ' + a.join(', ')).toBe(true);
});
