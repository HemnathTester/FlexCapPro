import { test, expect, openWizardAt, expectNoWrites, allErrors, setValue } from './_support/wizard';

// Manual: TC_BIZ_MONTHVOL_04.
test("SE-WIZ-BIZ-MONTHVOL-04-EXPECTED-MONTHLY-TRANS-VOLUME-CURRENCY-ALWAYS-SELECTED The currency of Expected Monthly Trans Volume is always selected (AED), so it can never be left unselected", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  const sel = page.locator('[formcontrolname=volumeCurrency]').nth(1);
  await expect(sel.locator('option:checked')).toHaveText(/AED/);
  const texts = (await sel.locator('option').allInnerTexts()).map((s) => s.trim());
  expect(texts.every((s) => s.length > 0), 'no blank option').toBe(true);
  await setValue(page, "expectedMonthlyTransVolume", '50000');
  expect((await allErrors(page)).filter((e) => /currenc/i.test(e)), 'no currency message').toEqual([]);
  expectNoWrites(w);
});
