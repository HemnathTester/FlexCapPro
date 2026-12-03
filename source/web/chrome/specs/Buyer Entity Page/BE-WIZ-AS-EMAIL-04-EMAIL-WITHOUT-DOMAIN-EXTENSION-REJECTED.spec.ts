import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// New (UI gap review 2026-10-14). LIVE: the Admin Email ID rejects "user@x" ("Invalid Email format.") but this box accepts it and the step completes (see KI-BE-018).
test("BE-WIZ-AS-EMAIL-04-EMAIL-WITHOUT-DOMAIN-EXTENSION-REJECTED An Authorized Signatory Email ID without a domain extension (user@x) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { email: 'user@x' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'email'), 'a message for user@x').not.toBe('');
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
