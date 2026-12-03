import { test, expect, openWizardAt, expectNoWrites } from './_support/wizard';

// Manual: TC_STEP_05.
test("BE-WIZ-STEP-05-URL-CANNOT-SKIP-AHEAD Opening the onboarding address directly never skips ahead of the first incomplete step", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  for (const url of ['/freightForwarders/onBoarding?step=5', '/freightForwarders/onBoarding?step=bank', '/freightForwarders/onBoarding/bank', '/freightForwarders/onBoarding#review']) {
    await page.goto(url);
    await page.waitForTimeout(1500);
    const reviewShown = await page.getByText('Review & Submit Your Onboarding').isVisible().catch(() => false);
    const bankShown = await page.getByRole('button', { name: /Add Account/ }).isVisible().catch(() => false);
    expect(reviewShown || bankShown, `${url} must not open a later step`).toBe(false);
  }
  expect(w.saves.length, 'nothing was saved').toBe(0);
  expectNoWrites(w);
});
