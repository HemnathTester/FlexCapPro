import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf, maxLengthOf } from './_support/wizard';

// New (UI gap review 2026-10-14). The box takes at most 20 characters (maxlength 20).
test("SE-WIZ-BIZ-ANNUAL-07-ANNUAL-PROJECTED-VOLUME-20-DIGIT-LIMIT Annual Projected Volume accepts 20 digits and cuts anything longer at 20", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "annualProjectedVolume", '12345678901234567890');
  expect(await valueOf(page, "annualProjectedVolume"), '20 digits kept').toBe('12345678901234567890');
  expect(await errorText(page, "annualProjectedVolume"), 'no message at 20 digits').toBe('');
  await setValue(page, "annualProjectedVolume", '123456789012345678901');
  expect((await valueOf(page, "annualProjectedVolume")).length, 'the 21st digit is not accepted').toBe(20);
  expect(await maxLengthOf(page, "annualProjectedVolume")).toBe('20');
  expectNoWrites(w);
});
