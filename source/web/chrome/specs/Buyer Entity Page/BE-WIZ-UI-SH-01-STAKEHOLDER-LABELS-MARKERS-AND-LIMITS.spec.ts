import { test, expect, openWizardAt, expectNoWrites, fld, file } from './_support/wizard';

// New (UI gap review 2026-10-14). Ground truth of the screen captured 2026-10-14: every mandatory field is marked with * in its placeholder, the optional one is not, and each box has its length limit.
test("BE-WIZ-UI-SH-01-STAKEHOLDER-LABELS-MARKERS-AND-LIMITS Stakeholder Details shows every field with its label, a * on each mandatory field and the expected length limit", async ({ page }) => {
  const w = await openWizardAt(page, "sh");
  const fields: [string, string, string?][] = [["name","Name *","50"],["dateOfBirth","Date of Birth *"],["nationality","Nationality *"],["residency","Residency *"],["sharePercentage","Share Percentage *"],["idNumber","ID Number *","15"]];
  for (const [fcn, placeholder, max] of fields) {
    await expect.soft(fld(page, fcn), `${fcn} placeholder`).toHaveAttribute('placeholder', placeholder);
    if (max) await expect.soft(fld(page, fcn), `${fcn} length limit`).toHaveAttribute('maxlength', max);
  }
  await expect.soft(fld(page, 'idType').locator('option').first(), 'ID Type label').toHaveText('ID Type *');
  await expect.soft(page.locator('.file-placeholder').first(), 'ID Copy hint').toBeVisible();
  await expect.soft(page.getByRole('button', { name: /ADD STAKEHOLDER/ }), 'add button').toBeVisible();
  expectNoWrites(w);
});
