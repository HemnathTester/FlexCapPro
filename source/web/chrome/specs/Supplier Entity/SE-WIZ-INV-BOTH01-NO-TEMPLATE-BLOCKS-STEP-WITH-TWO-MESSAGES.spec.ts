import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced } from './_support/wizard';

// New (UI gap review 2026-10-14). Both templates are mandatory.
test("SE-WIZ-INV-BOTH01-NO-TEMPLATE-BLOCKS-STEP-WITH-TWO-MESSAGES Save and Proceed with no template attached shows a message for each template and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'inv');
  const before = w.saves.length;
  await proceed(w);
  const errors = (await allErrors(page)).join(' | ');
  expect(errors).toMatch(/PDF/i);
  expect(errors).toMatch(/CSV/i);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
