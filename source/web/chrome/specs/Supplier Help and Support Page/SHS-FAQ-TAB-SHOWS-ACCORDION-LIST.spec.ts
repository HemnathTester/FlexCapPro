import { test, expect, openHelp, faqQuestions } from './_support/help';

// Manual: TC_FAQ_01.
test('SHS-FAQ-TAB-SHOWS-ACCORDION-LIST FAQ tab shows the accordion list with every question collapsed and a chevron', async ({ page }) => {
  await openHelp(page);
  await expect(page.locator('a.nav-link.active').filter({ hasText: /^(FAQ|Terms & Conditions|Support)$/ })).toHaveText('FAQ');
  await expect(page.getByText('Frequently Asked Question')).toBeVisible();
  const questions = faqQuestions(page);
  await expect(questions).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await expect(questions.nth(i)).toBeVisible();
    await expect(questions.nth(i), `question ${i + 1} starts collapsed`).toHaveClass(/collapsed/);
  }
  await expect(page.locator('.accordion-collapse.show')).toHaveCount(0);
});
