import { test, expect, openWizardAt, expectNoWrites, proceed, submitOnboarding, acceptTerms, termsChecked } from './_support/wizard';

// Manual: TC_TNC_04.
test("SE-WIZ-TNC-04-TERMS-ACCEPTANCE-KEPT The accepted Terms & Conditions stay accepted after going back and forward", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  await acceptTerms(page);
  await page.getByText('Previous Step', { exact: false }).first().click();
  await page.waitForTimeout(900);
  await proceed(w);
  await expect(submitOnboarding(page)).toBeVisible();
  expect(await termsChecked(page), 'the acceptance is still ticked').toBe(true);
  expectNoWrites(w);
});
