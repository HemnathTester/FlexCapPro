import { test, expect, openHelp, faqQuestions } from './_support/help';

// Manual: TC_FAQ_03. All three documented pairs, each answer complete (no truncation).
const PAIRS: Array<[string, RegExp]> = [
  ['How do I submit an invoice?', /bulk CSV upload or manually via the portal/],
  ['How do I track my settlement?', /settle/i],
  ['What is the threshold date, and why is it important?', /threshold date determines the last date for submitting invoices within a particular billing cycle/],
];

test('BHS-FAQ-ALL-THREE-QA-PAIRS-DISPLAY Each of the three documented questions expands to its own complete answer', async ({ page }, testInfo) => {
  await openHelp(page);
  for (const [question, expected] of PAIRS) {
    await faqQuestions(page).filter({ hasText: question }).click();
    const answer = page.locator('.accordion-collapse.show');
    await expect(answer, `answer for "${question}"`).toHaveCount(1);
    const text = (await answer.innerText()).replace(/\s+/g, ' ').trim();
    expect(text, `answer for "${question}"`).toMatch(expected);
    expect(text.length, 'answer is not cut off').toBeGreaterThan(40);
    expect(text, 'answer ends like a sentence').toMatch(/[.!?]$/);
    testInfo.annotations.push({ type: 'answer', description: `${question} -> ${text.slice(0, 90)}` });
  }
});
