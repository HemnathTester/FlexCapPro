import { test, expect, openWizardAt, expectNoWrites, allErrors, submitOnboarding } from './_support/wizard';

// Manual: TC_TNC_02.
test("BE-WIZ-TNC-02-SUBMIT-WITHOUT-TERMS-BLOCKED Submit Onboarding without accepting the Terms & Conditions is blocked with a message", async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  const before = w.saves.length;
  await submitOnboarding(page).click();
  await page.waitForTimeout(1200);
  const message = [...(await allErrors(page)), ...(await page.locator('.swal2-popup:visible').allInnerTexts())].join(' | ');
  expect(w.saves.length, 'nothing is submitted').toBe(before);
  expect(message, 'a message asks for the acceptance').toMatch(/terms|accept|agree/i);
  expectNoWrites(w);
});
