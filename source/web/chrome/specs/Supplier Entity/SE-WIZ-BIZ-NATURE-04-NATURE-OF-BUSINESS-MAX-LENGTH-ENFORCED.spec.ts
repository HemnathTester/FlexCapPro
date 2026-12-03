import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_BIZ_NATURE_04.
test("SE-WIZ-BIZ-NATURE-04-NATURE-OF-BUSINESS-MAX-LENGTH-ENFORCED Nature of Business cannot be longer than its limit of 100 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "natureOfBusiness", 'A'.repeat(300));
  const shown = await valueOf(page, "natureOfBusiness");
  const message = await errorText(page, "natureOfBusiness");
  expect(shown.length <= 100 || message !== '', `the field must stop at 100 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
