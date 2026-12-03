import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_HIGHTXN_01. LIVE: The currency is a list with only AED, preselected.
test("SE-WIZ-BIZ-HIGHTXN-01-VALID-HIGHEST-SINGLE-TRANSACTION-VALUE-ACCEPTED A valid Highest Single Transaction Value is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "highestSingleTransactionValue", "50000");
  await touch(page, "highestSingleTransactionValue");
  expect(await valueOf(page, "highestSingleTransactionValue"), 'the value is kept').toBe("50000");
  expect(await errorText(page, "highestSingleTransactionValue"), 'no validation message').toBe('');
  expectNoWrites(w);
});
