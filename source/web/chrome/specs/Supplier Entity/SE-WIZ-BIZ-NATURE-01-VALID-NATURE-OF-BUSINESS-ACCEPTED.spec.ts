import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_NATURE_01.
test("SE-WIZ-BIZ-NATURE-01-VALID-NATURE-OF-BUSINESS-ACCEPTED A valid Nature of Business is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "natureOfBusiness", "Airline / Air Cargo Services");
  await touch(page, "natureOfBusiness");
  expect(await valueOf(page, "natureOfBusiness"), 'the value is kept').toBe("Airline / Air Cargo Services");
  expect(await errorText(page, "natureOfBusiness"), 'no validation message').toBe('');
  expectNoWrites(w);
});
