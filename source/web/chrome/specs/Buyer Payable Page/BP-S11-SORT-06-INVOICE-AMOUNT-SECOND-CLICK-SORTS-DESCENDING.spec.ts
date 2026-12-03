import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Owner request 2026-10-23: check every filter and the page navigation.
test("BP-S11-SORT-06-INVOICE-AMOUNT-SECOND-CLICK-SORTS-DESCENDING A second click on the Invoice Amount heading shows the largest invoice amount of all invoices first (descending) @known-defect", async ({ page }) => {
  const pay = await openPayables(page);
  const largest = Math.max(...(pay.invoices as any[]).map((i) => i.invoiceAmount));
  const head = page.locator('table thead th').filter({ hasText: 'Invoice Amount' }).first();
  await head.click();
  await page.waitForTimeout(2200);
  await head.click();
  await page.waitForTimeout(2500);
  const first = parseAmount((await payRows(page))[0]['Invoice Amount']);
  expect(first, 'the first row must hold the largest invoice amount (' + largest + ') after the second click').toBe(largest);
});
