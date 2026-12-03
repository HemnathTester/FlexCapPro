import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_DOB_02.
test("SE-WIZ-AS-DOB-02-EMPTY-DATE-OF-BIRTH-REJECTED An empty Date of Birth shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { dateOfBirth: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "dateOfBirth"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
