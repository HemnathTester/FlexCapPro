import { test, expect, dismissMessageBox, openWizardAt, expectNoWrites, errorText, proceed, advanced, setValue, fillAdmin } from './_support/wizard';

// New (UI gap review 2026-10-14). Boundary of the UAE number length (+971 selected).
test("SE-WIZ-ADMIN-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED An Admin Mobile Number of 8 digits is rejected and one of 9 digits is accepted", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, { adminContactNumber: '12345678' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'adminContactNumber'), '8 digits give a message').not.toBe('');
  expect(advanced(w, before), '8 digits cannot complete the step').toBe(false);
  await dismissMessageBox(page);
  await setValue(page, 'adminContactNumber', '123456789');
  await proceed(w);
  expect(advanced(w, before), '9 digits complete the step').toBe(true);
  expectNoWrites(w);
});
