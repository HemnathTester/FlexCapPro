import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, proceed, advanced, submitOnboarding } from './_support/wizard';

// Manual: TC_REVIEW_04.
test("BE-WIZ-REVIEW-04-INCOMPLETE-STEP-BLOCKS-SUBMIT An incomplete mandatory step cannot be passed on the way back to submitting", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  await page.locator('a.edit-link', { hasText: 'Edit' }).nth(0).click();
  await page.waitForTimeout(1200);
  await setValue(page, 'businessTrn', '');
  const before = w.saves.length;
  await proceed(w);
  expect(advanced(w, before), 'an incomplete step cannot be passed').toBe(false);
  expect(await errorText(page, 'businessTrn'), 'the missing value is named').toMatch(/required/i);
  await expect(submitOnboarding(page), 'Submit is not reachable').toHaveCount(0);
  expectNoWrites(w);
});
