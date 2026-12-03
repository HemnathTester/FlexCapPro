import { test, expect, openWizardAt, expectNoWrites, fld } from './_support/wizard';

// Manual: TC_BIZ_COUNTRY_03.
test("BE-WIZ-BIZ-COUNTRY-03-COUNTRY-IS-A-FIXED-VALUE Country is a fixed read-only value, not a list, so there are no options to compare", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  const el = fld(page, 'country');
  expect(await el.evaluate((e) => e.tagName)).toBe('INPUT');
  await expect(el).toHaveJSProperty('readOnly', true);
  await expect(el).toHaveValue('United Arab Emirates');
  expectNoWrites(w);
});
