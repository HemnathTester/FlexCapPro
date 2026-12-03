import { test, expect, openHelp, faqQuestions } from './_support/help';

// Manual: TC_FAQ_06.
test('SHS-FAQ-OTHER-QUESTIONS-STAY-VISIBLE While one answer is open the other questions stay visible, collapsed, in the list', async ({ page }) => {
  await openHelp(page);
  const questions = faqQuestions(page);
  for (const open of [0, 1, 2]) {
    await questions.nth(open).click();
    for (let i = 0; i < 3; i++) {
      await expect(questions.nth(i)).toBeVisible();
      await expect(questions.nth(i), `question ${i + 1} while question ${open + 1} is open`).toBeInViewport();
      if (i !== open) await expect(questions.nth(i)).toHaveClass(/collapsed/);
    }
  }
});
