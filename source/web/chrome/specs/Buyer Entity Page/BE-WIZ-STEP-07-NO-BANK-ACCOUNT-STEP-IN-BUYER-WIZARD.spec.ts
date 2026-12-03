import { test, expect, openWizardAt, expectNoWrites } from './_support/wizard';

// Covers TC_FF_BANK_* and TC_STEP_07 for the Buyer wizard: the stepper has no Bank Account step.
test('BE-WIZ-STEP-07-NO-BANK-ACCOUNT-STEP-IN-BUYER-WIZARD The Buyer onboarding stepper lists Business Info, Commercial License, Articles of Association, Stakeholder, Signatory, Admin, Payment file, Compliance and Review, with no Bank Account step', async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  const text = (await page.locator('.timeline-row').allInnerTexts()).join(' | ');
  for (const s of ['Business Info', 'Commercial License', 'Articles of Association', 'Stakeholder Details', 'Authorized Signatory Details', 'Account Admin', 'Payment file', 'Compliance', 'Review & Submit']) expect(text, `step "${s}"`).toContain(s);
  expect(text, 'no Bank Account step').not.toMatch(/Bank Account/i);
  expectNoWrites(w);
});
