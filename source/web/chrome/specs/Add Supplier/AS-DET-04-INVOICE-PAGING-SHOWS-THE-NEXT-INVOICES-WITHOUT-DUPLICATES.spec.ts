import { test, expect, BIG, showing, openInvoices } from './_support/supplier';
// Manual: TC-FUNC-014.
test("AS-DET-04-INVOICE-PAGING-SHOWS-THE-NEXT-INVOICES-WITHOUT-DUPLICATES Page 2 of the invoice grid shows rows 11 to 20 with no invoice repeated from page 1", async ({ page }) => {
  await openInvoices(page, BIG);
  const ids = async () => (await page.locator('table tbody tr td:first-child').allInnerTexts()).map((r) => r.trim());
  const p1 = await ids();
  await page.locator('.bh-pagination-number, .bh-pagination').getByText('2', { exact: true }).first().click();
  await page.waitForTimeout(2200);
  expect(await showing(page)).toMatchObject({ from: 11, to: 20 });
  const p2 = await ids();
  expect(p2.length).toBe(10);
  expect(p2.filter((x) => p1.includes(x)), 'repeated invoices').toEqual([]);
});
