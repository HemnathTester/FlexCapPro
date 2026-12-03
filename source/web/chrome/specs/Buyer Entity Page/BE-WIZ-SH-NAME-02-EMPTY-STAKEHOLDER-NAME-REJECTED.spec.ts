import { test, expect, openWizardAt, expectNoWrites, errorText, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_NAME_02. LIVE: The field holds at most 50 characters. Errors appear when ADD STAKEHOLDER is pressed.
test("BE-WIZ-SH-NAME-02-EMPTY-STAKEHOLDER-NAME-REJECTED An empty Stakeholder Name shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { name: null });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  expect.soft(await errorText(page, "name"), 'inline "required" message').toMatch(/required/i);
  await expect.soft(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
