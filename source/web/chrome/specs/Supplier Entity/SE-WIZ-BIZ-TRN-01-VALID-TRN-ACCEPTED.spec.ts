import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_TRN_01. LIVE: Live label is "Tax Registration Number (TRN)"; the message reads "TRN is required.".
test("SE-WIZ-BIZ-TRN-01-VALID-TRN-ACCEPTED A valid TRN is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "businessTrn", "REH93949234");
  await touch(page, "businessTrn");
  expect(await valueOf(page, "businessTrn"), 'the value is kept').toBe("REH93949234");
  expect(await errorText(page, "businessTrn"), 'no validation message').toBe('');
  expectNoWrites(w);
});
