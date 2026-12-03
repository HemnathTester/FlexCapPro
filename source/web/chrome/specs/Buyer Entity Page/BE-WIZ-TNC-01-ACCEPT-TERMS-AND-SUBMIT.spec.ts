import { test, expect, openWizardAt, expectNoWrites, submitOnboarding, acceptTerms } from './_support/wizard';

// Manual: TC_TNC_01.
test("BE-WIZ-TNC-01-ACCEPT-TERMS-AND-SUBMIT Accepting the Terms & Conditions and pressing Submit Onboarding sends a complete (non-draft) submission", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  await acceptTerms(page);
  const before = w.saves.length;
  await submitOnboarding(page).click();
  await page.waitForTimeout(1500);
  expect(w.saves.length, 'a submission is sent').toBeGreaterThan(before);
  const sent = w.saves.at(-1);
  expect(sent.isDraft, 'a final (non-draft) submission').toBe(false);
  expect(sent.businessDetails?.isAgreedTermsAndConditions, 'the acceptance is sent').toBe(true);
  // The submission was answered locally: nothing reached UAT.
  expectNoWrites(w);
});
