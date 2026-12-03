import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_MAXDAILY_02.
test("SE-WIZ-BIZ-MAXDAILY-02-EMPTY-MAXIMUM-DAILY-VOLUME-REJECTED An empty Maximum Daily Volume shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { maxDailyVolume: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "maxDailyVolume"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
