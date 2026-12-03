import { test, expect, openWizardAt, expectNoWrites, errorText, valueOf, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_DOB_03.
test("SE-WIZ-SH-DOB-03-FUTURE-DATE-OF-BIRTH-REJECTED A Date of Birth in the future is rejected with a message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  const future = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
  await fillStakeholderForm(w, { dateOfBirth: future });
  const shown = await valueOf(page, 'dateOfBirth');
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  if (shown !== '') {
    expect(await errorText(page, 'dateOfBirth'), 'a message for a date in the future').not.toBe('');
    await expect(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
  }
  expectNoWrites(w);
});
