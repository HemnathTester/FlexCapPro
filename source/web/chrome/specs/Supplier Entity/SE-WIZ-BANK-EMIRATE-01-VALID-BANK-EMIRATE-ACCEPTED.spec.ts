import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BANK_EMIRATE_01. LIVE: Bank Emirate is a free-text field (at most 50), not a dropdown.
test("SE-WIZ-BANK-EMIRATE-01-VALID-BANK-EMIRATE-ACCEPTED A valid Bank Emirate is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await setValue(page, "bankEmirate", "Dubai");
  await touch(page, "bankEmirate");
  expect(await valueOf(page, "bankEmirate"), 'the value is kept').toBe("Dubai");
  expect(await errorText(page, "bankEmirate"), 'no validation message').toBe('');
  expectNoWrites(w);
});
