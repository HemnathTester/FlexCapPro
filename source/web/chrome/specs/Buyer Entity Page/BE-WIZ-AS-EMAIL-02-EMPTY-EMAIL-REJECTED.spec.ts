import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_EMAIL_02.
test("BE-WIZ-AS-EMAIL-02-EMPTY-EMAIL-REJECTED An empty Email shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { email: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "email"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
