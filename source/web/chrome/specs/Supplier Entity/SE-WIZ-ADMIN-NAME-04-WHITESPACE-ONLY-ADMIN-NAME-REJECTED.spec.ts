import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillAdmin } from './_support/wizard';

// New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.
test("SE-WIZ-ADMIN-NAME-04-WHITESPACE-ONLY-ADMIN-NAME-REJECTED Admin Name made of spaces only is treated as empty: a \"required\" message shows and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, "admin");
  await fillAdmin(w, { adminName: '   ' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, "adminName"), 'a "required" message for spaces only').toMatch(/required/i);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
