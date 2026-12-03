import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_CITY_02.
test("BE-WIZ-BIZ-CITY-02-EMPTY-CITY-REJECTED An empty City shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { city: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "city"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
