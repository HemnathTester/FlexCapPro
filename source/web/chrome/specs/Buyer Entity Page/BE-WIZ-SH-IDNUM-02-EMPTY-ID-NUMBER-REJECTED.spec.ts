import { test, expect, openWizardAt, expectNoWrites, errorText, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_IDNUM_02.
test("BE-WIZ-SH-IDNUM-02-EMPTY-ID-NUMBER-REJECTED An empty ID Number shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { idNumber: null });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  expect.soft(await errorText(page, "idNumber"), 'inline "required" message').toMatch(/required/i);
  await expect.soft(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
