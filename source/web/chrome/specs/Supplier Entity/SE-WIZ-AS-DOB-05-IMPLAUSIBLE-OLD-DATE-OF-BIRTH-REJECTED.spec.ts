import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// New (UI gap review 2026-10-14). LIVE: the date box has no earliest date and accepts 1880-01-01 (see KI-SE-019).
test("SE-WIZ-AS-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED A Date of Birth in 1880 (a person aged 146) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { dateOfBirth: '1880-01-01' });
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'a birth date in 1880 cannot complete the step').toBe(false);
  expect(await errorText(page, 'dateOfBirth'), 'a message for 1880-01-01').not.toBe('');
  expectNoWrites(w);
});
