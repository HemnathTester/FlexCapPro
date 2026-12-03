import { test, expect, openWizardAt, expectNoWrites, fld, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// New (UI gap review 2026-10-14). A number typed for one ID type must not slip through as another.
test("SE-WIZ-SH-IDTYPE-04-CHANGING-ID-TYPE-REVALIDATES-ID-NUMBER A passport number typed first and then switched to ID Type Emirates ID does not add a stakeholder", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fld(page, 'idType').selectOption({ label: 'Passport' });
  await fillStakeholderForm(w, { idType: 'Passport', idNumber: 'A1234567' });
  await fld(page, 'idType').selectOption({ label: 'Emirates ID' });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(700);
  expect(await stakeholderRows(page).count(), 'A1234567 is not an Emirates ID, nothing is added').toBe(0);
  expectNoWrites(w);
});
