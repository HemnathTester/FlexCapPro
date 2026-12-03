import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_ESTAB_02.
test("SE-WIZ-BIZ-ESTAB-02-EMPTY-ESTABLISHMENT-TYPE-REJECTED An empty Establishment Type shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { establishmentType: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "establishmentType"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
