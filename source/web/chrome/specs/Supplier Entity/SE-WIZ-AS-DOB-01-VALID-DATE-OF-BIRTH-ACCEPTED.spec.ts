import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_AS_DOB_01.
test("SE-WIZ-AS-DOB-01-VALID-DATE-OF-BIRTH-ACCEPTED A valid Date of Birth is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await setValue(page, "dateOfBirth", "1980-01-10");
  await touch(page, "dateOfBirth");
  expect(await valueOf(page, "dateOfBirth"), 'the value is kept').toBe("1980-01-10");
  expect(await errorText(page, "dateOfBirth"), 'no validation message').toBe('');
  expectNoWrites(w);
});
