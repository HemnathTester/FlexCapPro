import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_CITY_01.
test("BE-WIZ-BIZ-CITY-01-VALID-CITY-ACCEPTED A valid City is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "city", "Dubai");
  await touch(page, "city");
  expect(await valueOf(page, "city"), 'the value is kept').toBe("Dubai");
  expect(await errorText(page, "city"), 'no validation message').toBe('');
  expectNoWrites(w);
});
