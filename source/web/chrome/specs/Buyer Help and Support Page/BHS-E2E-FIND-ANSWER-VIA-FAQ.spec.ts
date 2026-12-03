import { test, expect, dashboardToHelp, faqQuestions } from './_support/help';

// Manual: TC_E2E_01. Dashboard -> Help -> FAQ tab -> click a question -> the answer expands.
test('BHS-E2E-FIND-ANSWER-VIA-FAQ From the Dashboard a user opens Help, clicks a FAQ question and the answer expands below it', async ({ page }) => {
  await dashboardToHelp(page);
  await faqQuestions(page).filter({ hasText: 'What is the threshold date' }).click();
  const answer = page.locator('.accordion-collapse.show');
  await expect(answer).toHaveCount(1);
  await expect(answer).toContainText(/threshold date/i);
  await expect(answer).toBeVisible();
});
