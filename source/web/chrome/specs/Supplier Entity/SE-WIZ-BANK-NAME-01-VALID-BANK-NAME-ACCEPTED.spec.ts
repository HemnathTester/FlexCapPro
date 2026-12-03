import { test, expect, openWizardAt, expectNoWrites, errorText, valueOf, pickBank } from './_support/wizard';

// Manual: TC_BANK_NAME_01. LIVE: Bank Name is a searchable list of 85 banks (ending in "Other (bank not listed)"), not a free-text field.
test("SE-WIZ-BANK-NAME-01-VALID-BANK-NAME-ACCEPTED A valid Bank Name is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await pickBank(page, 'Emirates NBD');
  expect(await valueOf(page, 'bicCode'), 'the Swift/BIC code is filled in from the bank').not.toBe('');
  expect(await errorText(page, 'bankName'), 'no validation message').toBe('');
  expectNoWrites(w);
});
