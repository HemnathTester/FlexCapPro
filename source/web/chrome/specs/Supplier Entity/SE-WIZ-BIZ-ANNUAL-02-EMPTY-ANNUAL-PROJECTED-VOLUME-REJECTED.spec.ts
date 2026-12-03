import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_ANNUAL_02.
test("SE-WIZ-BIZ-ANNUAL-02-EMPTY-ANNUAL-PROJECTED-VOLUME-REJECTED An empty Annual Projected Volume shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { annualProjectedVolume: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "annualProjectedVolume"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
