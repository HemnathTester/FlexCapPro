import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BANK_IBAN_01.
test("SE-WIZ-BANK-IBAN-01-VALID-IBAN-ACCEPTED A valid IBAN is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await setValue(page, "bankIdentifierNumber", "AE278347873827842378347");
  await touch(page, "bankIdentifierNumber");
  expect(await valueOf(page, "bankIdentifierNumber"), 'the value is kept').toBe("AE278347873827842378347");
  expect(await errorText(page, "bankIdentifierNumber"), 'no validation message').toBe('');
  expectNoWrites(w);
});
