import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_ADMIN_MOBILE_01. LIVE: Nine digits; the country code is a separate list (+971 by default).
test("BE-WIZ-ADMIN-MOBILE-01-VALID-ADMIN-MOBILE-NUMBER-ACCEPTED A valid Admin Mobile Number is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await setValue(page, "adminContactNumber", "501234567");
  await touch(page, "adminContactNumber");
  expect(await valueOf(page, "adminContactNumber"), 'the value is kept').toBe("501234567");
  expect(await errorText(page, "adminContactNumber"), 'no validation message').toBe('');
  expectNoWrites(w);
});
