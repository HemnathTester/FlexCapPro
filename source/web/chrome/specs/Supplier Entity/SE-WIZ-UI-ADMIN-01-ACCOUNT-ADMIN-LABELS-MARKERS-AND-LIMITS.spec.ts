import { test, expect, openWizardAt, expectNoWrites, fld, file } from './_support/wizard';

// New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.
test("SE-WIZ-UI-ADMIN-01-ACCOUNT-ADMIN-LABELS-MARKERS-AND-LIMITS Account Admin Details shows every field with its label, a * on each mandatory field and the expected length limit", async ({ page }) => {
  const w = await openWizardAt(page, "admin");
  const fields: [string, string, string?][] = [["adminName","Admin Name *","50"],["adminContactNumber","Mobile Number *","9"],["adminEmailAddress","Admin Email ID *"],["adminCivilId","Emirates ID Number *","15"]];
  for (const [fcn, placeholder, max] of fields) {
    await expect.soft(fld(page, fcn), `${fcn} placeholder`).toHaveAttribute('placeholder', placeholder);
    if (max) await expect.soft(fld(page, fcn), `${fcn} length limit`).toHaveAttribute('maxlength', max);
  }
  await expect.soft(page.locator('.file-placeholder').first(), 'Emirates ID Copy hint').toContainText('Emirates ID Copy *');
  expectNoWrites(w);
});
