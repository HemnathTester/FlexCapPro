import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.
test("SE-WIZ-AS-NAME-05-WHITESPACE-ONLY-AUTHORIZED-SIGNATORY-NAME-REJECTED Authorized Signatory Name made of spaces only is treated as empty: a \"required\" message shows and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, "as");
  await fillSignatory(w, { name: '   ' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, "name"), 'a "required" message for spaces only').toMatch(/required/i);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
