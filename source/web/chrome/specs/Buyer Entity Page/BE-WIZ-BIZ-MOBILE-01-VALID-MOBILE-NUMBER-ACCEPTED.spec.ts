import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_MOBILE_01. LIVE: The number has nine digits; the country code is a separate list (+971 by default).
test("BE-WIZ-BIZ-MOBILE-01-VALID-MOBILE-NUMBER-ACCEPTED A valid Mobile Number is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "mobileNumber", "666464566");
  await touch(page, "mobileNumber");
  expect(await valueOf(page, "mobileNumber"), 'the value is kept').toBe("666464566");
  expect(await errorText(page, "mobileNumber"), 'no validation message').toBe('');
  expectNoWrites(w);
});
