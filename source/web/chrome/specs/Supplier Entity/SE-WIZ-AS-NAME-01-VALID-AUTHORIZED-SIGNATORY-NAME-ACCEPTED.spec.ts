import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_AS_NAME_01.
test("SE-WIZ-AS-NAME-01-VALID-AUTHORIZED-SIGNATORY-NAME-ACCEPTED A valid Authorized Signatory Name is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await setValue(page, "name", "Rehan");
  await touch(page, "name");
  expect(await valueOf(page, "name"), 'the value is kept').toBe("Rehan");
  expect(await errorText(page, "name"), 'no validation message').toBe('');
  expectNoWrites(w);
});
