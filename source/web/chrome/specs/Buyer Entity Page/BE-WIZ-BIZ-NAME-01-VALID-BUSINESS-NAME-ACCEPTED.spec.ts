import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_NAME_01. LIVE: Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.
test("BE-WIZ-BIZ-NAME-01-VALID-BUSINESS-NAME-ACCEPTED A valid Business Name is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "businessLegalName", "Rehan Airlines");
  await touch(page, "businessLegalName");
  expect(await valueOf(page, "businessLegalName"), 'the value is kept').toBe("Rehan Airlines");
  expect(await errorText(page, "businessLegalName"), 'no validation message').toBe('');
  expectNoWrites(w);
});
