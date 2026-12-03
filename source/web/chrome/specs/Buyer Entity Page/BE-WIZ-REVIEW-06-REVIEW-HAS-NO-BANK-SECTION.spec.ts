import { test, expect, openWizardAt, expectNoWrites, reviewText } from './_support/wizard';

// Covers TC_REVIEW bank checks for the Buyer wizard: the Review page has no bank section.
test('BE-WIZ-REVIEW-06-REVIEW-HAS-NO-BANK-SECTION The Review and Submit page of a Buyer shows no bank account section or bank values', async ({ page }) => {
  const w = await openWizardAt(page, 'review');
  const text = await reviewText(page);
  expect(text, 'no bank section').not.toMatch(/Bank Account|IBAN|Bank Branch/i);
  expectNoWrites(w);
});
