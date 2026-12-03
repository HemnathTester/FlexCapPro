import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_TRADE_01. LIVE: Live label is "Commercial License Number" (the manual says "Trade/RE Reference Number").
test("SE-WIZ-BIZ-TRADE-01-VALID-COMMERCIAL-LICENSE-NUMBER-ACCEPTED A valid Commercial License Number is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "commercialLicenseNumber", "RE7437853878348");
  await touch(page, "commercialLicenseNumber");
  expect(await valueOf(page, "commercialLicenseNumber"), 'the value is kept').toBe("RE7437853878348");
  expect(await errorText(page, "commercialLicenseNumber"), 'no validation message').toBe('');
  expectNoWrites(w);
});
