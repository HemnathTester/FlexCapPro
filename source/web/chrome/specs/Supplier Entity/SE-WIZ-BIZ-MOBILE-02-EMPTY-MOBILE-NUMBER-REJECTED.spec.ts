import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_MOBILE_02.
test("SE-WIZ-BIZ-MOBILE-02-EMPTY-MOBILE-NUMBER-REJECTED An empty Mobile Number shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { mobileNumber: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "mobileNumber"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
