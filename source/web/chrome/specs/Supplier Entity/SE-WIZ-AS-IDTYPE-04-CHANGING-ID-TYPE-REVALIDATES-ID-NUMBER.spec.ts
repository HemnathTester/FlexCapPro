import { test, expect, openWizardAt, expectNoWrites, proceed, advanced, fld, fillSignatory } from './_support/wizard';

// New (UI gap review 2026-10-14). A number typed for one ID type must not slip through as another.
test("SE-WIZ-AS-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER A passport number typed first and then switched to ID Type Emirates ID cannot complete the step", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fld(page, 'idType').selectOption({ label: 'Passport' });
  await fillSignatory(w, { idType: 'Passport', idNumber: 'A1234567' });
  await fld(page, 'idType').selectOption({ label: 'Emirates ID' });
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'A1234567 is not an Emirates ID').toBe(false);
  expectNoWrites(w);
});
