import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_NATURE_02.
test("SE-WIZ-BIZ-NATURE-02-EMPTY-NATURE-OF-BUSINESS-REJECTED An empty Nature of Business shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { natureOfBusiness: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "natureOfBusiness"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
