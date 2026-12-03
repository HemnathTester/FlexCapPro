import { test, expect, FIELD, openAdd } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21). VERIFIED 2026-10-21: the box has no maxlength (Business Name 80, Licence 30, TRN 30 have one).
test("AS-ADD-13-UNIQUE-ID-HAS-A-LENGTH-LIMIT The Supplier Unique ID box stops long text (Business Name, Licence and TRN already do) @known-defect", async ({ page }) => {
  await openAdd(page);
  await page.locator(FIELD.uid).fill('U'.repeat(300));
  expect((await page.locator(FIELD.uid).inputValue()).length, 'characters kept').toBeLessThan(300);
});
