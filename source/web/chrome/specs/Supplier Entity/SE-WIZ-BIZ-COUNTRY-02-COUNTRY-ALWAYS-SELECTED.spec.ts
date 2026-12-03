import { test, expect, openWizardAt, expectNoWrites, fld, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_COUNTRY_02.
test("SE-WIZ-BIZ-COUNTRY-02-COUNTRY-ALWAYS-SELECTED Country always has a value (United Arab Emirates, read-only), so it can never be left unselected", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await expect(fld(page, 'country')).toHaveJSProperty('readOnly', true);
  await fillBiz(w);
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'country'), 'no Country message').toBe('');
  expect(advanced(w, before), 'a complete Business Info moves on').toBe(true);
  expectNoWrites(w);
});
