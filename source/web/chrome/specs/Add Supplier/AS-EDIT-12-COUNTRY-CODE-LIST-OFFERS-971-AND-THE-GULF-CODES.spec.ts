import { test, expect, SHARED, openEdit } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-EDIT-12-COUNTRY-CODE-LIST-OFFERS-971-AND-THE-GULF-CODES The country-code list offers +971 and the other listed codes", async ({ page }) => {
  await openEdit(page, SHARED);
  const options = (await page.locator('select.country-code-select option').allInnerTexts()).map((o) => o.trim());
  expect(options).toEqual(expect.arrayContaining(['+971', '+973', '+968', '+974', '+966', '+965', '+1']));
});
