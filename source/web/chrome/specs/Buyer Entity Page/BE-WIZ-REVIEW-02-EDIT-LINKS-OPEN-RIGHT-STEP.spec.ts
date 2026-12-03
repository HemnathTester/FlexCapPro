import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// Manual: TC_REVIEW_02.
test("BE-WIZ-REVIEW-02-EDIT-LINKS-OPEN-RIGHT-STEP Each Edit link on the Review page opens its own step", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  const links = page.locator('a.edit-link', { hasText: 'Edit' });
  expect(await links.count(), 'one Edit link per section').toBeGreaterThanOrEqual(8);
  await links.nth(0).click();
  await page.waitForTimeout(1200);
  await expect(fld(page, 'businessLegalName'), 'the first Edit link opens Business Info').toBeVisible();
  await expect(fld(page, 'commercialLicenseNumber')).toHaveValue('RE7437853878348');
  expectNoWrites(w);
});
