import { test, expect, openWizardAt, expectNoWrites, errorText, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_IDNUM_03. LIVE: The field holds at most 15 characters and does not accept a leading space.
test("BE-WIZ-SH-IDNUM-03-INVALID-ID-NUMBER-REJECTED An invalid ID Number (12@#$) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { idNumber: "12@#$" });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  {
    expect(await errorText(page, "idNumber"), 'a message for 12@#$').not.toBe('');
    await expect(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
  }
  expectNoWrites(w);
});
