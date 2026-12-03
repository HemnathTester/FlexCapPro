import { test, expect, SHARED, openEdit } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21). VERIFIED 2026-10-21: the form is titled "Update Buyer Details" and its boxes are called Buyer Commercial License Number, Buyer TRN Number, Buyer Unique ID and Buyer Email.
test("AS-EDIT-10-EDIT-FORM-DOES-NOT-CALL-A-SUPPLIER-A-BUYER The form for editing a supplier is titled and labelled for a supplier, not for a buyer @known-defect", async ({ page }) => {
  await openEdit(page, SHARED);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(text, 'form title').not.toContain('Update Buyer Details');
  expect(await page.getByPlaceholder(/^Buyer /).count(), 'labels that say Buyer').toBe(0);
});
