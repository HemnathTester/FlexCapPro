import { test, expect, SHARED, editField, EDIT, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: TC-VAL-011.
test("AS-EDIT-03-CLEARED-BUSINESS-NAME-BLOCKS-THE-SAVE Clearing Business Name in the edit form is refused with \"Business Name is required\"", async ({ page }) => {
  await openEdit(page, SHARED);
  await fillEditValid(page);
  await editField(page, EDIT.name).fill('');
  await proceedBtn(page).click();
  await page.waitForTimeout(1200);
  await expect(page.getByText('Business Name is required').first()).toBeVisible();
  await expect(page.getByText('Update Relationship Manager'), 'the form is not submitted').toHaveCount(0);
});
