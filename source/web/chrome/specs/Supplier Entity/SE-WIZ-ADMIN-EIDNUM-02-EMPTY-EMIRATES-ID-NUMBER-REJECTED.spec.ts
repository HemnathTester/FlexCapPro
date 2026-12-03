import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillAdmin } from './_support/wizard';

// Manual: TC_ADMIN_EIDNUM_02.
test("SE-WIZ-ADMIN-EIDNUM-02-EMPTY-EMIRATES-ID-NUMBER-REJECTED An empty Emirates ID Number shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, { adminCivilId: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "adminCivilId"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
