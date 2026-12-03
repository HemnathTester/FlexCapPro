import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_BIZ_NAME_04. LIVE: Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.
test("SE-WIZ-BIZ-NAME-04-BUSINESS-NAME-MAX-LENGTH-ENFORCED Business Name cannot be longer than its limit of 100 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "businessLegalName", 'A'.repeat(300));
  const shown = await valueOf(page, "businessLegalName");
  const message = await errorText(page, "businessLegalName");
  expect(shown.length <= 100 || message !== '', `the field must stop at 100 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
