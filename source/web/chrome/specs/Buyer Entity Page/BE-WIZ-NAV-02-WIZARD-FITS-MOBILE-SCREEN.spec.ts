import { test, expect, openWizard, expectNoWrites, fld } from './_support/wizard';

// New (live-UI review 2026-10-14). At a phone width (390 x 844) the wizard has no sideways scroll and its first step can be reached and filled.
test('BE-WIZ-NAV-02-WIZARD-FITS-MOBILE-SCREEN On a phone-sized screen the onboarding wizard has no sideways scroll and its Business Info step is usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const w = await openWizard(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no horizontal scroll').toBe(true);
  await fld(page, 'commercialLicenseNumber').scrollIntoViewIfNeeded();
  await fld(page, 'commercialLicenseNumber').fill('RE7437853878348');
  await expect(fld(page, 'commercialLicenseNumber')).toHaveValue('RE7437853878348');
  const save = page.getByRole('button', { name: /Save and Proceed/ });
  await save.scrollIntoViewIfNeeded();
  await expect(save, 'Save and Proceed is reachable').toBeVisible();
  expectNoWrites(w);
});
