import { test, expect, openHelp, faqQuestions } from './_support/help';

// Manual: TC_FAQ_05, TC_FAQ_06 (collapse by clicking again, TC_FAQ_04, is its own known-defect scenario). Live behaviour (confirmed on UAT): single-open accordion.
test('SHS-FAQ-ACCORDION-SINGLE-OPEN Opening a question closes the previous one and the other questions stay visible', async ({ page }) => {
  await openHelp(page);
  const questions = faqQuestions(page);
  const open = page.locator('.accordion-collapse.show');

  await questions.nth(0).click();
  await expect(open).toHaveCount(1);
  await expect(questions.nth(0)).not.toHaveClass(/collapsed/);

  await questions.nth(1).click();
  await expect(open, 'only one answer is open at a time').toHaveCount(1);
  await expect(questions.nth(0)).toHaveClass(/collapsed/);
  await expect(questions.nth(1)).not.toHaveClass(/collapsed/);
  for (let i = 0; i < 3; i++) await expect(questions.nth(i), 'other questions stay visible while one is open').toBeVisible();

  // Rapid clicking across all three never leaves two open.
  for (const i of [0, 1, 2, 1, 0, 2]) await questions.nth(i).click({ delay: 20 });
  await expect(open).toHaveCount(1);
});
