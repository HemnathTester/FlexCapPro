import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_MONTHVOL_01. LIVE: The currency is a list with only AED, preselected.
test("SE-WIZ-BIZ-MONTHVOL-01-VALID-EXPECTED-MONTHLY-TRANS-VOLUME-ACCEPTED A valid Expected Monthly Trans Volume is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "expectedMonthlyTransVolume", "50000");
  await touch(page, "expectedMonthlyTransVolume");
  expect(await valueOf(page, "expectedMonthlyTransVolume"), 'the value is kept').toBe("50000");
  expect(await errorText(page, "expectedMonthlyTransVolume"), 'no validation message').toBe('');
  expectNoWrites(w);
});
