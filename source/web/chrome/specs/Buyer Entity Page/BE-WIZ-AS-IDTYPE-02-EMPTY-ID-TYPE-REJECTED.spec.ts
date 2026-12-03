import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_IDTYPE_02.
test("BE-WIZ-AS-IDTYPE-02-EMPTY-ID-TYPE-REJECTED An empty ID Type shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { idType: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "idType"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
