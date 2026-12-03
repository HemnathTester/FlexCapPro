import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_VAT_02.
test("SE-WIZ-BIZ-VAT-02-EMPTY-VAT-REGISTRATION-NUMBER-REJECTED An empty VAT Registration Number shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { vatRegistrationNumber: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "vatRegistrationNumber"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
