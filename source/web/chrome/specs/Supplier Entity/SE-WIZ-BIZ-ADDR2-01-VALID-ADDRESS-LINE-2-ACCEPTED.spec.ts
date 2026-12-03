import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, touch, valueOf } from './_support/wizard';

// Manual: TC_BIZ_ADDR2_01. LIVE: Address Line 2 is optional (no "*"), so there is no empty case.
test("SE-WIZ-BIZ-ADDR2-01-VALID-ADDRESS-LINE-2-ACCEPTED A valid Address Line 2 is accepted with no validation error", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "address2", "Near Al Barsha");
  await touch(page, "address2");
  expect(await valueOf(page, "address2"), 'the value is kept').toBe("Near Al Barsha");
  expect(await errorText(page, "address2"), 'no validation message').toBe('');
  expectNoWrites(w);
});
