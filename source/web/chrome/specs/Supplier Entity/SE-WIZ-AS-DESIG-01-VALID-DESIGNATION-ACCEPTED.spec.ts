import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_AS_DESIG_01.
test("SE-WIZ-AS-DESIG-01-VALID-DESIGNATION-ACCEPTED A valid Designation is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await setValue(page, "designation", "Head of Management");
  await touch(page, "designation");
  expect(await valueOf(page, "designation"), 'the value is kept').toBe("Head of Management");
  expect(await errorText(page, "designation"), 'no validation message').toBe('');
  expectNoWrites(w);
});
