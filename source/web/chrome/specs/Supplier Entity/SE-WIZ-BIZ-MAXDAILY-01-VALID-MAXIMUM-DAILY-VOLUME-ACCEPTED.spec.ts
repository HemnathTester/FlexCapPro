import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_MAXDAILY_01. LIVE: The currency is a list with only AED, preselected.
test("SE-WIZ-BIZ-MAXDAILY-01-VALID-MAXIMUM-DAILY-VOLUME-ACCEPTED A valid Maximum Daily Volume is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "maxDailyVolume", "50000");
  await touch(page, "maxDailyVolume");
  expect(await valueOf(page, "maxDailyVolume"), 'the value is kept').toBe("50000");
  expect(await errorText(page, "maxDailyVolume"), 'no validation message').toBe('');
  expectNoWrites(w);
});
