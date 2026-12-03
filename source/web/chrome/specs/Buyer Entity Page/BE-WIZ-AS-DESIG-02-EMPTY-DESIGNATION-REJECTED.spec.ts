import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_DESIG_02.
test("BE-WIZ-AS-DESIG-02-EMPTY-DESIGNATION-REJECTED An empty Designation shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { designation: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "designation"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
