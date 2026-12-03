import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillAdmin } from './_support/wizard';

// Manual: TC_ADMIN_MOBILE_02.
test("BE-WIZ-ADMIN-MOBILE-02-EMPTY-ADMIN-MOBILE-NUMBER-REJECTED An empty Admin Mobile Number shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, { adminContactNumber: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "adminContactNumber"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
