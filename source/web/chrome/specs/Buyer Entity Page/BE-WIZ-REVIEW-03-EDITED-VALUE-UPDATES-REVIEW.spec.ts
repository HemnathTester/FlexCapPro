import { test, expect, openWizardAt, expectNoWrites, fld, setValue, proceed, reviewText } from './_support/wizard';

// Manual: TC_REVIEW_03. LIVE (Buyer): there is no Bank Account step, so the value edited from Review is the City of the Business Info step.
test("BE-WIZ-REVIEW-03-EDITED-VALUE-UPDATES-REVIEW A value edited from the Review page shows updated on the Review page again", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  await page.locator('a.edit-link', { hasText: 'Edit' }).first().click();
  await page.waitForTimeout(1200);
  await expect(fld(page, 'city'), 'the Business Info step is showing').toBeVisible();
  await setValue(page, 'city', 'UPDATED CITY');
  for (let i = 0; i < 9 && !(await page.getByText('Review & Submit Your Onboarding').isVisible().catch(() => false)); i++) { await proceed(w); }
  await expect(page.getByText('Review & Submit Your Onboarding')).toBeVisible();
  expect(await reviewText(page), 'the updated city shows on the review page').toContain('UPDATED CITY');
  expect(await reviewText(page), 'other data is still there').toContain('PO-56 STREET');
  expectNoWrites(w);
});
