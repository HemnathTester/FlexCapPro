import { test, expect, openWizardAt, expectNoWrites, fld, errorText } from './_support/wizard';

// Manual: TC_BANK_ACCCUR_01. LIVE: The list contains only AED.
test("SE-WIZ-BANK-ACCCUR-01-VALID-ACCOUNT-CURRENCY-ACCEPTED A valid Account Currency is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fld(page, "accountCurrency").selectOption({ label: "AED" });
  const shown = await fld(page, "accountCurrency").evaluate((e) => (e as HTMLSelectElement).selectedOptions[0]?.textContent?.trim());
  expect(shown, 'the choice is kept').toBe("AED");
  expect(await errorText(page, "accountCurrency"), 'no validation message').toBe('');
  expectNoWrites(w);
});
