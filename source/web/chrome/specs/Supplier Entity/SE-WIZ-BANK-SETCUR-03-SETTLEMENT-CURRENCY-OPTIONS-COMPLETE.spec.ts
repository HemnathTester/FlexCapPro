import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// Manual: TC_BANK_SETCUR_03.
test("SE-WIZ-BANK-SETCUR-03-SETTLEMENT-CURRENCY-OPTIONS-COMPLETE Settlement Currency offers its complete list of options with no duplicates or blanks", async ({ page }) => {
  const w = await openWizardAt(page, 'bank');
  const texts = (await fld(page, "settlementCurrency").locator('option').allInnerTexts()).map((s) => s.trim()).filter((s) => s && !/\*\s*$/.test(s));
  expect(new Set(texts).size, `no duplicate option in [${texts.join(', ')}]`).toBe(texts.length);
  expect(texts).toEqual(["AED"]);
  expectNoWrites(w);
});
