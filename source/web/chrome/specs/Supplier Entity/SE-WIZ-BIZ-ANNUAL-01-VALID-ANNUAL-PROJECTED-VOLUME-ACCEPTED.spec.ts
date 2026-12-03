import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_ANNUAL_01. LIVE: The currency is a list with only AED, preselected.
test("SE-WIZ-BIZ-ANNUAL-01-VALID-ANNUAL-PROJECTED-VOLUME-ACCEPTED A valid Annual Projected Volume is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "annualProjectedVolume", "50000");
  await touch(page, "annualProjectedVolume");
  expect(await valueOf(page, "annualProjectedVolume"), 'the value is kept').toBe("50000");
  expect(await errorText(page, "annualProjectedVolume"), 'no validation message').toBe('');
  expectNoWrites(w);
});
