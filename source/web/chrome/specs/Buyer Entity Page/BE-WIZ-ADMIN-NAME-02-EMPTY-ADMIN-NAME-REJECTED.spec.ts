import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillAdmin } from './_support/wizard';

// Manual: TC_ADMIN_NAME_02.
test("BE-WIZ-ADMIN-NAME-02-EMPTY-ADMIN-NAME-REJECTED An empty Admin Name shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, { adminName: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "adminName"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
