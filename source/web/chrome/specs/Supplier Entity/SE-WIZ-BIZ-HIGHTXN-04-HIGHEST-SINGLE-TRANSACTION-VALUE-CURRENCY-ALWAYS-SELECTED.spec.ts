import { test, expect, openWizardAt, expectNoWrites, allErrors, setValue } from './_support/wizard';

// Manual: TC_BIZ_HIGHTXN_04.
test("SE-WIZ-BIZ-HIGHTXN-04-HIGHEST-SINGLE-TRANSACTION-VALUE-CURRENCY-ALWAYS-SELECTED The currency of Highest Single Transaction Value is always selected (AED), so it can never be left unselected", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  const sel = page.locator('[formcontrolname=volumeCurrency]').nth(4);
  await expect(sel.locator('option:checked')).toHaveText(/AED/);
  const texts = (await sel.locator('option').allInnerTexts()).map((s) => s.trim());
  expect(texts.every((s) => s.length > 0), 'no blank option').toBe(true);
  await setValue(page, "highestSingleTransactionValue", '50000');
  expect((await allErrors(page)).filter((e) => /currenc/i.test(e)), 'no currency message').toEqual([]);
  expectNoWrites(w);
});
