import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf, maxLengthOf } from './_support/wizard';

// New (live-UI review 2026-10-14). The box takes at most 10 characters (maxlength 10): 10 digits are accepted, an 11th is not accepted.
test("SE-WIZ-BIZ-OUTLETS-04-OUTLETS-10-DIGIT-LIMIT Number of Entities accepts 10 digits and cuts anything longer at 10", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "numberOfOutlets", "1234567890");
  expect(await valueOf(page, "numberOfOutlets"), '10 digits kept').toBe("1234567890");
  expect(await errorText(page, "numberOfOutlets"), 'no message at 10 digits').toBe('');
  await setValue(page, "numberOfOutlets", "12345678901");
  expect((await valueOf(page, "numberOfOutlets")).length, 'the 11th digit is not accepted').toBe(10);
  expect(await maxLengthOf(page, "numberOfOutlets")).toBe('10');
  expectNoWrites(w);
});
