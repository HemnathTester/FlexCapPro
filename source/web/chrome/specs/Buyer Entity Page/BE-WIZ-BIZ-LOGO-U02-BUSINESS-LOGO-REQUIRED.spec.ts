import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced, file, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_LOGO_U02. LIVE: Allowed formats: JPG, JPEG, PNG. The field is a click-to-choose box; the file name appears inside it.
test("BE-WIZ-BIZ-LOGO-U02-BUSINESS-LOGO-REQUIRED Business Logo is mandatory: without a file the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, {}, { logo: false });
  const before = w.saves.length;
  await proceed(w);
  const errors = await allErrors(page);
  expect(errors.some((e) => /logo/i .test(e) && /required/i.test(e)), `a "required" message for the file (messages: ${errors.join(' | ')})`).toBe(true);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
