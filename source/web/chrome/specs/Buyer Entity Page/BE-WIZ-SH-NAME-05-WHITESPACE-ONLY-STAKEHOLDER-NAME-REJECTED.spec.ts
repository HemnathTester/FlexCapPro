import { test, expect, openWizardAt, expectNoWrites, errorText, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// New (UI gap review 2026-10-14). Spaces are not a value: the box drops them, so the field is empty and mandatory.
test("BE-WIZ-SH-NAME-05-WHITESPACE-ONLY-STAKEHOLDER-NAME-REJECTED Stakeholder Name made of spaces only is treated as empty: a \"required\" message shows and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { name: '   ' });
  const rowsBefore = await stakeholderRows(page).count();
  await addStakeholderButton(page).click();
  await page.waitForTimeout(700);
  expect(await errorText(page, "name"), 'a "required" message for spaces only').toMatch(/required/i);
  expect(await stakeholderRows(page).count(), 'nothing is added').toBe(rowsBefore);
  expectNoWrites(w);
});
