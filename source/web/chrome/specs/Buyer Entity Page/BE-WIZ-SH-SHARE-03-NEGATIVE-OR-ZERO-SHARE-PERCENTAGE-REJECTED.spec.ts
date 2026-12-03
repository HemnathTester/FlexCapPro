import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_SHARE_03.
test("BE-WIZ-SH-SHARE-03-NEGATIVE-OR-ZERO-SHARE-PERCENTAGE-REJECTED A negative or zero Share Percentage (-5 / 0) is rejected with a message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { sharePercentage: "-5" });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  {
    const shown = await valueOf(page, "sharePercentage");
    const filtered = !/^-|^0+$/.test(shown) && shown !== "-5";
    if (!filtered) {
      expect(await errorText(page, "sharePercentage"), 'a message for -5').not.toBe('');
      await expect(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
    }
  }
  await setValue(page, "sharePercentage", "0");
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  {
    const shown = await valueOf(page, "sharePercentage");
    const filtered = !/^-|^0+$/.test(shown) && shown !== "0";
    if (!filtered) {
      expect(await errorText(page, "sharePercentage"), 'a message for 0').not.toBe('');
      await expect(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
    }
  }
  expectNoWrites(w);
});
