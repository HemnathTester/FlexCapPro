import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillAdmin } from './_support/wizard';

// New (live-UI review 2026-10-14). LIVE message: "Admin Email is required."
test('BE-WIZ-ADMIN-MAIL-02-EMPTY-ADMIN-EMAIL-REJECTED An empty Admin Email ID shows a "required" message and the step cannot be completed', async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, { adminEmailAddress: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, 'adminEmailAddress'), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
