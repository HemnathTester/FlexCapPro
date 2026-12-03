import { test, expect, openHelp, faqQuestions } from './_support/help';

// extra (page-level gap review 2026-10-21). LIVE: Enter opens the focused question and sets aria-expanded; Tab moves on to the next question button.
test("BHS-FAQ-QUESTION-OPENS-WITH-THE-ENTER-KEY A FAQ question can be opened from the keyboard (Enter) and Tab moves to the next question", async ({ page }) => {
  await openHelp(page);
  const q = faqQuestions(page);
  await q.first().focus();
  await page.keyboard.press('Enter');
  await expect(q.first()).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.accordion-collapse.show')).toHaveCount(1);
  await page.keyboard.press('Tab');
  await expect(q.nth(1)).toBeFocused();
});
