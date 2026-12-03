import { test, expect, openHelp, faqQuestions } from './_support/help';

// Manual: TC_FAQ_04. KNOWN DEFECT (UAT): clicking an open question again does not collapse it; the only way to close an answer is to
// open another question, so the last answer can never be hidden.
test('BHS-FAQ-COLLAPSE-OPEN-QUESTION Clicking an open question again collapses its answer @known-defect', async ({ page }) => {
  await openHelp(page);
  const questions = faqQuestions(page);
  await questions.nth(0).click();
  await expect(page.locator('.accordion-collapse.show')).toHaveCount(1);
  await questions.nth(0).click();
  await expect(page.locator('.accordion-collapse.show'), 'the open answer must hide again').toHaveCount(0);
  await expect(questions.nth(0)).toHaveClass(/collapsed/);
});
