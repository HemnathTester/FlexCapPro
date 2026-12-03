import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_YEARS_01.
test("SE-WIZ-BIZ-YEARS-01-VALID-YEARS-IN-BUSINESS-ACCEPTED A valid Years in Business is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "yearsInBusiness", "8");
  await touch(page, "yearsInBusiness");
  expect(await valueOf(page, "yearsInBusiness"), 'the value is kept').toBe("8");
  expect(await errorText(page, "yearsInBusiness"), 'no validation message').toBe('');
  expectNoWrites(w);
});
