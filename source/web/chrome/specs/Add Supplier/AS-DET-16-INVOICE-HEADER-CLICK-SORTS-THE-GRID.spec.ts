import { test, expect, BIG, openInvoices } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-DET-16-INVOICE-HEADER-CLICK-SORTS-THE-GRID Clicking the Invoice Number heading sorts the invoices ascending and a second click descending", async ({ page }) => {
  await openInvoices(page, BIG);
  const ids = async () => (await page.locator('table tbody tr td:first-child').allInnerTexts()).map((s) => s.trim());
  const cmp = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });
  const before = await ids();
  await page.locator('table th', { hasText: 'Invoice Number' }).first().click();
  await page.waitForTimeout(1500);
  const asc = await ids();
  expect(asc, 'the order changed').not.toEqual(before);
  expect(asc, 'ascending').toEqual([...asc].sort(cmp));
  await page.locator('table th', { hasText: 'Invoice Number' }).first().click();
  await page.waitForTimeout(1500);
  const desc = await ids();
  expect(desc, 'descending').toEqual([...desc].sort(cmp).reverse());
});
