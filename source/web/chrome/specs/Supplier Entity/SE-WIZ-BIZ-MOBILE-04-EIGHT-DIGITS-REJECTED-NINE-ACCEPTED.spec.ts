import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, setValue, maxLengthOf, fillBiz } from './_support/wizard';

// New (UI gap review 2026-10-14). Boundary of the UAE number length (+971 selected).
test("SE-WIZ-BIZ-MOBILE-04-EIGHT-DIGITS-REJECTED-NINE-ACCEPTED A Mobile Number of 8 digits is rejected and one of 9 digits is accepted (the box takes at most 9)", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { mobileNumber: '12345678' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'mobileNumber'), '8 digits give a message').not.toBe('');
  expect(advanced(w, before), '8 digits cannot complete the step').toBe(false);
  expect(await maxLengthOf(page, 'mobileNumber')).toBe('9');
  await setValue(page, 'mobileNumber', '123456789');
  await proceed(w);
  expect(advanced(w, before), '9 digits complete the step').toBe(true);
  expectNoWrites(w);
});
