import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.
test("SE-WIZ-UI-AS-01-SIGNATORY-LABELS-MARKERS-AND-LIMITS Authorized Signatory Details shows every field with its label, a * on each mandatory field and the expected length limit", async ({ page }) => {
  const w = await openWizardAt(page, "as");
  const fields: [string, string, string?][] = [["name","Name *","50"],["designation","Designation *","50"],["email","Email ID *"],["dateOfBirth","Date of Birth *"],["nationality","Nationality *"],["residency","Residency *"],["idNumber","ID Number *","15"]];
  for (const [fcn, placeholder, max] of fields) {
    await expect.soft(fld(page, fcn), `${fcn} placeholder`).toHaveAttribute('placeholder', placeholder);
    if (max) await expect.soft(fld(page, fcn), `${fcn} length limit`).toHaveAttribute('maxlength', max);
  }
  await expect.soft(fld(page, 'idType').locator('option').first(), 'ID Type label').toHaveText('ID Type *');
  expectNoWrites(w);
});
