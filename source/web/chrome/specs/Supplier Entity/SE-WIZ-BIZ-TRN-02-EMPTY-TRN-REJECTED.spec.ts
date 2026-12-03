import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_TRN_02. LIVE: Live label is "Tax Registration Number (TRN)"; the message reads "TRN is required.".
test("SE-WIZ-BIZ-TRN-02-EMPTY-TRN-REJECTED An empty TRN shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { businessTrn: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "businessTrn"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
