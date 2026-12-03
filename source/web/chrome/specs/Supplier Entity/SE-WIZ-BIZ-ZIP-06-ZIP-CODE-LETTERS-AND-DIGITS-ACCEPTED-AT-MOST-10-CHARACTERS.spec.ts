import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, setValue, valueOf, maxLengthOf, fillBiz } from './_support/wizard';

// New (UI gap review 2026-10-14). Boundary of the ZIP / Area code box (maxlength 10).
test("SE-WIZ-BIZ-ZIP-06-ZIP-CODE-LETTERS-AND-DIGITS-ACCEPTED-AT-MOST-10-CHARACTERS A ZIP Code with letters and digits (AB12) is accepted and anything longer than 10 characters is cut at 10", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await setValue(page, 'zipCode', '12345678901');
  expect((await valueOf(page, 'zipCode')).length, 'the 11th character is not accepted').toBe(10);
  expect(await maxLengthOf(page, 'zipCode')).toBe('10');
  await fillBiz(w, { zipCode: 'AB12' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'zipCode'), 'AB12 gives no message').toBe('');
  expect(advanced(w, before), 'AB12 completes the step').toBe(true);
  expectNoWrites(w);
});
