import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_SH_SHARE_01.
test("SE-WIZ-SH-SHARE-01-VALID-SHARE-PERCENTAGE-ACCEPTED A valid Share Percentage is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'sh');
  await setValue(page, "sharePercentage", "45");
  await touch(page, "sharePercentage");
  expect(await valueOf(page, "sharePercentage"), 'the value is kept').toBe("45");
  expect(await errorText(page, "sharePercentage"), 'no validation message').toBe('');
  expectNoWrites(w);
});
