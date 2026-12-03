import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_AS_IDNUM_01.
test("BE-WIZ-AS-IDNUM-01-VALID-ID-NUMBER-ACCEPTED A valid ID Number is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await setValue(page, "idNumber", "784198012345671");
  await touch(page, "idNumber");
  expect(await valueOf(page, "idNumber"), 'the value is kept').toBe("784198012345671");
  expect(await errorText(page, "idNumber"), 'no validation message').toBe('');
  expectNoWrites(w);
});
