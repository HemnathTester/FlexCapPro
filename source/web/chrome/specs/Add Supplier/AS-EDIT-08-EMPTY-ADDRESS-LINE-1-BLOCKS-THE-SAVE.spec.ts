import { test, expect, SHARED, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: TC-VAL-016.
test("AS-EDIT-08-EMPTY-ADDRESS-LINE-1-BLOCKS-THE-SAVE Leaving Address Line 1 empty is refused with \"Address is required\"", async ({ page }) => {
  await openEdit(page, SHARED);
  await fillEditValid(page, { addr1: '' });
  await proceedBtn(page).click();
  await page.waitForTimeout(1200);
  await expect(page.getByText('Address is required').first()).toBeVisible();
  await expect(page.getByText('Update Relationship Manager')).toHaveCount(0);
});
