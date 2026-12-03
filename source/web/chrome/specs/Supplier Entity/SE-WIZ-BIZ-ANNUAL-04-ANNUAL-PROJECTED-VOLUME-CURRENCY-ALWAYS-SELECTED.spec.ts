import { test, expect, openWizardAt, expectNoWrites, allErrors, setValue } from './_support/wizard';

// Manual: TC_BIZ_ANNUAL_04.
test("SE-WIZ-BIZ-ANNUAL-04-ANNUAL-PROJECTED-VOLUME-CURRENCY-ALWAYS-SELECTED The currency of Annual Projected Volume is always selected (AED), so it can never be left unselected", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  const sel = page.locator('[formcontrolname=volumeCurrency]').nth(0);
  await expect(sel.locator('option:checked')).toHaveText(/AED/);
  const texts = (await sel.locator('option').allInnerTexts()).map((s) => s.trim());
  expect(texts.every((s) => s.length > 0), 'no blank option').toBe(true);
  await setValue(page, "annualProjectedVolume", '50000');
  expect((await allErrors(page)).filter((e) => /currenc/i.test(e)), 'no currency message').toEqual([]);
  expectNoWrites(w);
});
