import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_RES_02.
test("BE-WIZ-AS-RES-02-EMPTY-RESIDENCY-REJECTED An empty Residency shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { residency: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "residency"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
