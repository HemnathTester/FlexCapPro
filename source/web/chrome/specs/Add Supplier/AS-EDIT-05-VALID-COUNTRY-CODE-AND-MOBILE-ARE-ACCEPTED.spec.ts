import { test, expect, SHARED, proceedBtn, openEdit, fillEditValid } from './_support/supplier';
// Manual: TC-VAL-013.
test("AS-EDIT-05-VALID-COUNTRY-CODE-AND-MOBILE-ARE-ACCEPTED Country code +971 with mobile 501234567 passes the first step of the edit form", async ({ page }) => {
  await openEdit(page, SHARED);
  await page.locator('select.country-code-select').selectOption({ label: '+971' }).catch(() => page.locator('select.country-code-select').selectOption({ label: ' +971 ' }));
  await fillEditValid(page, { mobile: '501234567' });
  await proceedBtn(page).click();
  await expect(page.getByText('Update Relationship Manager').first(), 'no validation error: the form moves to step 2').toBeVisible({ timeout: 8000 });
});
