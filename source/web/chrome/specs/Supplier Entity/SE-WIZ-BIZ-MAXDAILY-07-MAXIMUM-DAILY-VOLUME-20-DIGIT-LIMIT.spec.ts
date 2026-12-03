import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf, maxLengthOf } from './_support/wizard';

// New (UI gap review 2026-10-14). The box takes at most 20 characters (maxlength 20).
test("SE-WIZ-BIZ-MAXDAILY-07-MAXIMUM-DAILY-VOLUME-20-DIGIT-LIMIT Maximum Daily Volume accepts 20 digits and cuts anything longer at 20", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "maxDailyVolume", '12345678901234567890');
  expect(await valueOf(page, "maxDailyVolume"), '20 digits kept').toBe('12345678901234567890');
  expect(await errorText(page, "maxDailyVolume"), 'no message at 20 digits').toBe('');
  await setValue(page, "maxDailyVolume", '123456789012345678901');
  expect((await valueOf(page, "maxDailyVolume")).length, 'the 21st digit is not accepted').toBe(20);
  expect(await maxLengthOf(page, "maxDailyVolume")).toBe('20');
  expectNoWrites(w);
});
