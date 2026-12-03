import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-SORT-07-AMOUNT-SORT-COVERS-EVERY-INVOICE-NOT-ONLY-THE-VISIBLE-PAGE After sorting by Invoice Amount ascending, the first row on page 1 holds the smallest amount of ALL invoices (not only of the ten rows that were on screen) @known-defect", async ({ page }) => {
  const pay = await openPayables(page);
  const smallest = Math.min(...(pay.invoices as any[]).map((i) => i.invoiceAmount));
  await page.locator('table thead th').filter({ hasText: 'Invoice Amount' }).first().click();
  await page.waitForTimeout(3000);
  const first = parseAmount((await payRows(page))[0]['Invoice Amount']);
  expect(first, 'the first row must hold the smallest invoice amount of all ' + pay.invoices.length + ' invoices').toBe(smallest);
});
