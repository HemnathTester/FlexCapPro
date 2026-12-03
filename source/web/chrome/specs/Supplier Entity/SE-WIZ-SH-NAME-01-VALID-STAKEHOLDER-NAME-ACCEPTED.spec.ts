import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_SH_NAME_01. LIVE: The field holds at most 50 characters. Errors appear when ADD STAKEHOLDER is pressed.
test("SE-WIZ-SH-NAME-01-VALID-STAKEHOLDER-NAME-ACCEPTED A valid Stakeholder Name is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await setValue(page, "name", "Sergey Kovalenko");
  await touch(page, "name");
  expect(await valueOf(page, "name"), 'the value is kept').toBe("Sergey Kovalenko");
  expect(await errorText(page, "name"), 'no validation message').toBe('');
  expectNoWrites(w);
});
