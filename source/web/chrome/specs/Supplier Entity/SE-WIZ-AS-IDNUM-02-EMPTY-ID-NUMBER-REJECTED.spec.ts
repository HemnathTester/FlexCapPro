import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_IDNUM_02.
test("SE-WIZ-AS-IDNUM-02-EMPTY-ID-NUMBER-REJECTED An empty ID Number shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { idNumber: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "idNumber"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
