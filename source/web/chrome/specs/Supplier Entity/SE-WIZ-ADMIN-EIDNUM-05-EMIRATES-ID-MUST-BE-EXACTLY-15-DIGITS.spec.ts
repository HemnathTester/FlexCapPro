import { test, expect, dismissMessageBox, openWizardAt, expectNoWrites, errorText, proceed, advanced, setValue, fillAdmin } from './_support/wizard';

// New (UI gap review 2026-10-14). Boundary of the Emirates ID length.
test("SE-WIZ-ADMIN-EIDNUM-05-EMIRATES-ID-MUST-BE-EXACTLY-15-DIGITS An Emirates ID Number of 14 or 16 digits is rejected with \"must be exactly 15 digits\" and one of 15 digits is accepted", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  const before = w.saves.length;
  for (const bad of ['78419901234567', '7841990123456712']) {
    await fillAdmin(w, { adminCivilId: bad });
    await proceed(w);
    expect(await errorText(page, 'adminCivilId'), `${bad.length} digits`).toMatch(/15 digits/i);
    expect(advanced(w, before), `${bad.length} digits cannot complete the step`).toBe(false);
  await dismissMessageBox(page);
  }
  await setValue(page, 'adminCivilId', '784199012345671');
  await proceed(w);
  expect(advanced(w, before), '15 digits complete the step').toBe(true);
  expectNoWrites(w);
});
