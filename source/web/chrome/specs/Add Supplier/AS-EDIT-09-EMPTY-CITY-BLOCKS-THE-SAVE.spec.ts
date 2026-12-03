import { test, expect, SHARED, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: TC-VAL-017.
test("AS-EDIT-09-EMPTY-CITY-BLOCKS-THE-SAVE Leaving City empty is refused with \"City is required\"", async ({ page }) => {
  await openEdit(page, SHARED);
  await fillEditValid(page, { city: '' });
  await proceedBtn(page).click();
  await page.waitForTimeout(1200);
  await expect(page.getByText('City is required').first()).toBeVisible();
  await expect(page.getByText('Update Relationship Manager')).toHaveCount(0);
});
