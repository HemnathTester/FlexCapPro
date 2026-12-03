import { test, expect, openWizardAt, expectNoWrites, fld, file, wrapperOf, stepText } from './_support/wizard';

// Manual: TC_STEP_04.
test("SE-WIZ-STEP-04-PREVIOUS-KEEPS-DATA Previous returns to the earlier step with the data and files still there", async ({ page }) => {
  const w = await openWizardAt(page, 'aoa');
  const before = await stepText(page);
  await page.getByText('Previous', { exact: false }).first().click();
  await page.waitForTimeout(900);
  const input = page.locator('input[type=file]').first();
  expect(await wrapperOf(input).locator('a').allInnerTexts(), 'the Commercial License file is still attached').toContain('se-wiz.pdf');
  await page.getByText('Previous', { exact: false }).first().click();
  await page.waitForTimeout(900);
  await expect(fld(page, 'businessLegalName'), 'Business Info is showing again').toBeVisible();
  await expect(fld(page, 'commercialLicenseNumber'), 'its data is still there').toHaveValue('RE7437853878348');
  expect(before).toBeTruthy();
  expectNoWrites(w);
});
