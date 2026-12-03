import { test, expect, BIG, openInvoices } from './_support/supplier';
// Manual: TC-FUNC-012.
test("AS-DET-02-INVOICE-GRID-HAS-THE-SEVEN-COLUMNS-WITH-DATA The supplier’s invoice grid shows Invoice Number, Date, Due Date, Amount, Currency, Overdue days and Payment Status, filled", async ({ page }) => {
  await openInvoices(page, BIG);
  const heads = (await page.locator('table th').allInnerTexts()).map((h) => h.trim());
  expect(heads).toEqual(['Invoice Number', 'Invoice Date', 'Invoice Due Date', 'Invoice Amount', 'Currency', 'Invoice Overdue (days)', 'Payment Status']);
  const first = (await page.locator('table tbody tr').first().locator('td').allInnerTexts()).map((c) => c.trim());
  for (const [i, v] of first.entries()) expect(v, 'column ' + heads[i]).not.toBe('');
});
