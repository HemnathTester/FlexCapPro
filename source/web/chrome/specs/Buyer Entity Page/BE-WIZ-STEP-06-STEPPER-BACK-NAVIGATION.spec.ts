import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// Manual: TC_STEP_06.
test("BE-WIZ-STEP-06-STEPPER-BACK-NAVIGATION A completed step can be reopened from the stepper without losing data", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await page.locator('.timeline-row', { hasText: 'Business Details' }).first().click();
  await page.waitForTimeout(1000);
  await page.locator('.timeline-row', { hasText: 'Business Info' }).first().click().catch(() => undefined);
  await page.waitForTimeout(1000);
  await expect(fld(page, 'businessLegalName'), 'a completed step can be reopened from the stepper').toBeVisible({ timeout: 4000 });
  await expect(fld(page, 'commercialLicenseNumber'), 'with its data').toHaveValue('RE7437853878348');
  expectNoWrites(w);
});
