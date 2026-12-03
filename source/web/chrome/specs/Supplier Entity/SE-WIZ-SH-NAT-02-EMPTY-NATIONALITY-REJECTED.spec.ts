import { test, expect, openWizardAt, expectNoWrites, errorText, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_NAT_02.
test("SE-WIZ-SH-NAT-02-EMPTY-NATIONALITY-REJECTED An empty Nationality shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { nationality: null });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  expect.soft(await errorText(page, "nationality"), 'inline "required" message').toMatch(/required/i);
  await expect.soft(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
