import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BANK_ACCNUM_01. LIVE: Digits only, at most 40.
test("SE-WIZ-BANK-ACCNUM-01-VALID-ACCOUNT-NUMBER-ACCEPTED A valid Account Number is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await setValue(page, "accountNumber", "1234567890123");
  await touch(page, "accountNumber");
  expect(await valueOf(page, "accountNumber"), 'the value is kept').toBe("1234567890123");
  expect(await errorText(page, "accountNumber"), 'no validation message').toBe('');
  expectNoWrites(w);
});
