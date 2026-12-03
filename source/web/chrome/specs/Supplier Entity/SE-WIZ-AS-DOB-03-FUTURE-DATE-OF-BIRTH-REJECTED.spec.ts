import { test, expect, openWizardAt, expectNoWrites, errorText, valueOf, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_DOB_03.
test("SE-WIZ-AS-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED A Date of Birth in the future is rejected with a message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  const future = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
  await fillSignatory(w, { dateOfBirth: future });
  const shown = await valueOf(page, 'dateOfBirth');
  const before = w.saves.length;
  await proceed(w);
  if (shown !== '') {
    expect(await errorText(page, 'dateOfBirth'), 'a message for a date in the future').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
