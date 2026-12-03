import { test, expect, openWizardAt, expectNoWrites, fld, errorText } from './_support/wizard';

// Manual: TC_BANK_SETCUR_01. LIVE: The list contains only AED.
test("SE-WIZ-BANK-SETCUR-01-VALID-SETTLEMENT-CURRENCY-ACCEPTED A valid Settlement Currency is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  await fld(page, "settlementCurrency").selectOption({ label: "AED" });
  const shown = await fld(page, "settlementCurrency").evaluate((e) => (e as HTMLSelectElement).selectedOptions[0]?.textContent?.trim());
  expect(shown, 'the choice is kept').toBe("AED");
  expect(await errorText(page, "settlementCurrency"), 'no validation message').toBe('');
  expectNoWrites(w);
});
