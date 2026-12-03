import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_NAT_02.
test("BE-WIZ-AS-NAT-02-EMPTY-NATIONALITY-REJECTED An empty Nationality shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { nationality: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "nationality"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
