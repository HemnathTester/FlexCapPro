import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf } from './_support/wizard';

// Manual: TC_BANK_ACCNAME_04.
test("SE-WIZ-BANK-ACCNAME-04-ACCOUNT-NAME-MAX-LENGTH-ENFORCED Account Name cannot be longer than its limit of 50 characters", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await setValue(page, "accountName", 'A'.repeat(300));
  const shown = await valueOf(page, "accountName");
  const message = await errorText(page, "accountName");
  expect(shown.length <= 50 || message !== '', `the field must stop at 50 characters or show a message (it holds ${shown.length})`).toBe(true);
  expectNoWrites(w);
});
