import { test, expect, SHARED, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: TC-VAL-015.
test("AS-EDIT-07-NUMERIC-AGREED-PAYDAYS-IS-ACCEPTED Agreed Paydays 30 passes the first step of the edit form", async ({ page }) => {
  await openEdit(page, SHARED);
  await fillEditValid(page, { payDays: '30' });
  await proceedBtn(page).click();
  await expect(page.getByText('Update Relationship Manager').first()).toBeVisible({ timeout: 8000 });
});
