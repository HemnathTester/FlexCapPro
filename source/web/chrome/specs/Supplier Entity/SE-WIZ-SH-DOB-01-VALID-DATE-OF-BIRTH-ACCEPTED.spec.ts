import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_SH_DOB_01. LIVE: A date picker (the field turns into a date input on focus); values are typed as yyyy-mm-dd. The picker already refuses dates after today (max attribute).
test("SE-WIZ-SH-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED A valid Date of Birth is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await setValue(page, "dateOfBirth", "1985-03-15");
  await touch(page, "dateOfBirth");
  expect(await valueOf(page, "dateOfBirth"), 'the value is kept').toBe("1985-03-15");
  expect(await errorText(page, "dateOfBirth"), 'no validation message').toBe('');
  expectNoWrites(w);
});
