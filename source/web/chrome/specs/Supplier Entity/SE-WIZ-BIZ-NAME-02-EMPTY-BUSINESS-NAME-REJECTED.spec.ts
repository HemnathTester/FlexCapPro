import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_NAME_02. LIVE: Live label is "Business Name" (the manual says "Organisation Name"); it is pre-filled from the Add New Entity pop-up.
test("SE-WIZ-BIZ-NAME-02-EMPTY-BUSINESS-NAME-REJECTED An empty Business Name shows a \"required\" message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { businessLegalName: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "businessLegalName"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
