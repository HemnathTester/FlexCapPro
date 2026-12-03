import { test, expect, SHARED, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: TC-VAL-012.
test("AS-EDIT-04-EMPTY-MOBILE-NUMBER-BLOCKS-THE-SAVE Leaving Mobile Number empty is refused with \"Mobile Number is required.\"", async ({ page }) => {
  await openEdit(page, SHARED);
  await fillEditValid(page, { mobile: '' });
  await proceedBtn(page).click();
  await page.waitForTimeout(1200);
  await expect(page.getByText('Mobile Number is required.').first()).toBeVisible();
  await expect(page.getByText('Update Relationship Manager')).toHaveCount(0);
});
