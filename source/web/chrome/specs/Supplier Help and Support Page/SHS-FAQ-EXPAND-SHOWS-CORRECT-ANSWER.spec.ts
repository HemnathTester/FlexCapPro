import { test, expect, openHelp, faqQuestions } from './_support/help';

// Manual: TC_FAQ_02 (question: "How do I submit an invoice?").
test('SHS-FAQ-EXPAND-SHOWS-CORRECT-ANSWER Clicking "How do I submit an invoice?" reveals the documented answer text', async ({ page }) => {
  await openHelp(page);
  await faqQuestions(page).filter({ hasText: 'How do I submit an invoice?' }).click();
  const answer = page.locator('.accordion-collapse.show');
  await expect(answer).toHaveCount(1);
  const text = (await answer.innerText()).replace(/\s+/g, ' ').trim();
  expect(text).toMatch(/bulk CSV upload or manually via the portal/);
  expect(text).toMatch(/CSV upload option allows for quick, efficient submission of multiple invoices at once/);
  expect(text).toMatch(/manual submission feature enables suppliers to enter invoices individually\.?$/);
});
