import { test, expect, openWizardAt, expectNoWrites, errorText, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// New (UI gap review 2026-10-14). LIVE: the date box has no earliest date (see KI-SE-019).
test("SE-WIZ-SH-DOB-05-IMPLAUSIBLE-OLD-DATE-OF-BIRTH-REJECTED A stakeholder Date of Birth in 1880 (a person aged 146) is rejected with a message and no stakeholder is added @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { dateOfBirth: '1880-01-01' });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(700);
  expect(await stakeholderRows(page).count(), 'no stakeholder is added').toBe(0);
  expect(await errorText(page, 'dateOfBirth'), 'a message for 1880-01-01').not.toBe('');
  expectNoWrites(w);
});
