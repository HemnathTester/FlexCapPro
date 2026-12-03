import { test, expect, openWizardAt, expectNoWrites, allErrors, file, fillStakeholderForm, addStakeholderButton, stakeholderRows } from './_support/wizard';

// Manual: TC_SH_IDCOPY_U02. LIVE: Allowed formats on the live field: PDF, JPG, JPEG, PNG (the manual says PDF, JPG, JPEG).
test("BE-WIZ-SH-IDCOPY-U02-STAKEHOLDER-ID-COPY-REQUIRED Stakeholder ID Copy is mandatory: without a file the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await fillStakeholderForm(w, {}, { idCopy: false });
  await addStakeholderButton(page).click();
  await page.waitForTimeout(600);
  const errors = await allErrors(page);
  expect(errors.some((e) => /copy/i .test(e) && /required/i.test(e)), `a "required" message for the file (messages: ${errors.join(' | ')})`).toBe(true);
  await expect(stakeholderRows(page), 'nothing is added to the table').toHaveCount(0);
  expectNoWrites(w);
});
