import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_MONTHVOL_02.
test("SE-WIZ-BIZ-MONTHVOL-02-EMPTY-EXPECTED-MONTHLY-TRANS-VOLUME-REJECTED An empty Expected Monthly Trans Volume shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { expectedMonthlyTransVolume: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "expectedMonthlyTransVolume"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
