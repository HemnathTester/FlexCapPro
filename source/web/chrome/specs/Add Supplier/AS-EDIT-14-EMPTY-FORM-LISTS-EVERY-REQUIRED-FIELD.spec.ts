import { test, expect, SHARED, proceedBtn, openEdit } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-EDIT-14-EMPTY-FORM-LISTS-EVERY-REQUIRED-FIELD Pressing Update and Proceed on the empty form names every mandatory field", async ({ page }) => {
  await openEdit(page, SHARED);
  await proceedBtn(page).click();
  await page.waitForTimeout(1200);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  for (const m of ['Business Name is required', 'Commercial License Number is required', 'TRN Number is required', 'Unique ID is required', 'Email is required', 'Address is required', 'City is required', 'Country is required', 'Mobile Number is required.']) expect(text, m).toContain(m);
});
