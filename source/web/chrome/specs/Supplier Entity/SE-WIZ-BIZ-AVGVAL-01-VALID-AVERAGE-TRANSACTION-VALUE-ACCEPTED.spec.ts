import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_AVGVAL_01. LIVE: The currency is a list with only AED, preselected.
test("SE-WIZ-BIZ-AVGVAL-01-VALID-AVERAGE-TRANSACTION-VALUE-ACCEPTED A valid Average Transaction Value is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "averageTransVolume", "50000");
  await touch(page, "averageTransVolume");
  expect(await valueOf(page, "averageTransVolume"), 'the value is kept').toBe("50000");
  expect(await errorText(page, "averageTransVolume"), 'no validation message').toBe('');
  expectNoWrites(w);
});
