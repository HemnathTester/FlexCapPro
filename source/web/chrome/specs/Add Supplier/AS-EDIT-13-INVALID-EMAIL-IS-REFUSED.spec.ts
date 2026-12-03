import { test, expect, SHARED, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-EDIT-13-INVALID-EMAIL-IS-REFUSED An email like abc@ is refused with \"Please enter a valid email address\"", async ({ page }) => {
  await openEdit(page, SHARED);
  await fillEditValid(page, { email: 'abc@' });
  await proceedBtn(page).click();
  await page.waitForTimeout(1200);
  await expect(page.getByText('Please enter a valid email address').first()).toBeVisible();
  await expect(page.getByText('Update Relationship Manager')).toHaveCount(0);
});
