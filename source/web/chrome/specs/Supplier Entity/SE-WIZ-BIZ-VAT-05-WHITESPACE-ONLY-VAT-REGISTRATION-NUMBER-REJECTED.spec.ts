import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// New (UI gap review 2026-10-14). KNOWN DEFECT (UAT): spaces only block the step silently: no message is shown under the box (see KI-SE-022). Spaces are not a value: the box drops them, so the field is empty and mandatory.
test("SE-WIZ-BIZ-VAT-05-WHITESPACE-ONLY-VAT-REGISTRATION-NUMBER-REJECTED VAT Registration Number made of spaces only is treated as empty: a \"required\" message shows and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, "biz");
  await fillBiz(w, { vatRegistrationNumber: '   ' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, "vatRegistrationNumber"), 'a "required" message for spaces only').toMatch(/required/i);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
