import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_NAME_02.
test("BE-WIZ-AS-NAME-02-EMPTY-AUTHORIZED-SIGNATORY-NAME-REJECTED An empty Authorized Signatory Name shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { name: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "name"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
