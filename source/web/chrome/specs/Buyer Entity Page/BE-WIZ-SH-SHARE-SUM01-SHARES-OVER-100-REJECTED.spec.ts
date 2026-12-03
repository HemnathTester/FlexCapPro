import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced, fillStakeholderForm, addStakeholder, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_SHARE_SUM01.
test("BE-WIZ-SH-SHARE-SUM01-SHARES-OVER-100-REJECTED Shares that add up to more than 100% (70% + 50%) are rejected and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await addStakeholder(w, { name: 'Stakeholder A', sharePercentage: '70' });
  await fillStakeholderForm(w, { name: 'Stakeholder B', sharePercentage: '50', idNumber: 'B7654321' });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(800);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  const rows = await stakeholderRows(page).count();
  if (rows === 2) {
    const before = w.saves.length;
    await proceed(w);
    expect(advanced(w, before), 'a total of 120% must not be accepted').toBe(false);
  }
  expect(rows === 1 || /100|total|exceed|share/i.test((await allErrors(page)).concat(await page.locator('.swal2-popup:visible').allInnerTexts()).join(' ')), `a message about the 100% limit (messages: ${message})`).toBe(true);
  expectNoWrites(w);
});
