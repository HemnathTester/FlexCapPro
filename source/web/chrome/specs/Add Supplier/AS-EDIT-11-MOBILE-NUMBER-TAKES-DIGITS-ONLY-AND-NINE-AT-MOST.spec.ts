import { test, expect, SHARED, editField, EDIT, openEdit } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-EDIT-11-MOBILE-NUMBER-TAKES-DIGITS-ONLY-AND-NINE-AT-MOST Letters are not accepted in Mobile Number and no more than nine digits are kept", async ({ page }) => {
  await openEdit(page, SHARED);
  await editField(page, EDIT.mobile).fill('abcdefghi');
  expect(await editField(page, EDIT.mobile).inputValue(), 'letters').toBe('');
  await editField(page, EDIT.mobile).fill('12345678901');
  expect((await editField(page, EDIT.mobile).inputValue()).length, 'digits kept').toBeLessThanOrEqual(9);
});
