import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, valueOf, maxLengthOf } from './_support/wizard';

// New (live-UI review 2026-10-14). The box takes at most 10 characters (maxlength 10): 10 digits are accepted, an 11th is not accepted.
test("SE-WIZ-BIZ-EMPLOYEES-04-EMPLOYEES-10-DIGIT-LIMIT Number of Employees accepts 10 digits and cuts anything longer at 10", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, "numberOfEmployees", "1234567890");
  expect(await valueOf(page, "numberOfEmployees"), '10 digits kept').toBe("1234567890");
  expect(await errorText(page, "numberOfEmployees"), 'no message at 10 digits').toBe('');
  await setValue(page, "numberOfEmployees", "12345678901");
  expect((await valueOf(page, "numberOfEmployees")).length, 'the 11th digit is not accepted').toBe(10);
  expect(await maxLengthOf(page, "numberOfEmployees")).toBe('10');
  expectNoWrites(w);
});
