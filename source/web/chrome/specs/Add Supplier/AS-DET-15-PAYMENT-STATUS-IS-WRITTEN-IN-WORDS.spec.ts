import { test, expect, BIG, openInvoices } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). VERIFIED 2026-10-21: the grid shows PARTIALLY_PAID (the Invoice Master and the reports write PARTIALLY PAID).
test("AS-DET-15-PAYMENT-STATUS-IS-WRITTEN-IN-WORDS The Payment Status column shows words such as \"PARTIALLY PAID\", not a code like PARTIALLY_PAID @known-defect", async ({ page }) => {
  await openInvoices(page, BIG);
  await page.locator('select.page-size-select').selectOption('50');
  await page.waitForTimeout(3000);
  const statuses = await page.locator('table tbody tr td:last-child').allInnerTexts();
  const codes = [...new Set(statuses.map((s) => s.trim()).filter((s) => s.includes('_')))];
  expect(codes, 'statuses shown as codes').toEqual([]);
});
