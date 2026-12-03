import { test, expect, openWizardAt, expectNoWrites, errorText, valueOf, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_SHARE_04.
test("SE-WIZ-SH-SHARE-04-NON-NUMERIC-SHARE-PERCENTAGE-REJECTED Letters in Share Percentage are not accepted", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, { sharePercentage: "abc" });
  const shown = await valueOf(page, "sharePercentage");
  if (/[a-z]/i.test(shown)) {
    await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
    expect(await errorText(page, "sharePercentage"), 'letters need a message').not.toBe('');
    await expect(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
  }
  expectNoWrites(w);
});
