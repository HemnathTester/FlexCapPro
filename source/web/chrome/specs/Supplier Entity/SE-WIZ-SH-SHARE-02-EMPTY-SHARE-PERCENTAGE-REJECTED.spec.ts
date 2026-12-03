import { test, expect, openWizardAt, expectNoWrites, errorText, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_SHARE_02.
test("SE-WIZ-SH-SHARE-02-EMPTY-SHARE-PERCENTAGE-REJECTED An empty Share Percentage shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { sharePercentage: null });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  expect.soft(await errorText(page, "sharePercentage"), 'inline "required" message').toMatch(/required/i);
  await expect.soft(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
