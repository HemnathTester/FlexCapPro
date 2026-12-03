import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_AS_NAT_01. LIVE: Nationality is a free-text field, not a dropdown.
test("BE-WIZ-AS-NAT-01-VALID-NATIONALITY-ACCEPTED A valid Nationality is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await setValue(page, "nationality", "United Arab Emirates");
  await touch(page, "nationality");
  expect(await valueOf(page, "nationality"), 'the value is kept').toBe("United Arab Emirates");
  expect(await errorText(page, "nationality"), 'no validation message').toBe('');
  expectNoWrites(w);
});
