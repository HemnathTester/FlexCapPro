import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_YEARS_02.
test("SE-WIZ-BIZ-YEARS-02-EMPTY-YEARS-IN-BUSINESS-REJECTED An empty Years in Business shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { yearsInBusiness: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "yearsInBusiness"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
