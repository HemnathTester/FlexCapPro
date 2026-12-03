import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_AVGVAL_02.
test("SE-WIZ-BIZ-AVGVAL-02-EMPTY-AVERAGE-TRANSACTION-VALUE-REJECTED An empty Average Transaction Value shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { averageTransVolume: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "averageTransVolume"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
