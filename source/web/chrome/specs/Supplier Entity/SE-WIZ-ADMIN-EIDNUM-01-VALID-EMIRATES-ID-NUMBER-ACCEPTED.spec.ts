import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_ADMIN_EIDNUM_01. LIVE: A numeric field of at most 15 digits: the dashes in "784-1990-1234567-1" cannot be typed.
test("SE-WIZ-ADMIN-EIDNUM-01-VALID-EMIRATES-ID-NUMBER-ACCEPTED A valid Emirates ID Number is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await setValue(page, "adminCivilId", "784199012345671");
  await touch(page, "adminCivilId");
  expect(await valueOf(page, "adminCivilId"), 'the value is kept').toBe("784199012345671");
  expect(await errorText(page, "adminCivilId"), 'no validation message').toBe('');
  expectNoWrites(w);
});
