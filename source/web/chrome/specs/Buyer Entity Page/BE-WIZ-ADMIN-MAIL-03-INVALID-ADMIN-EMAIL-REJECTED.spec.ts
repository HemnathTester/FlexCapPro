import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillAdmin, setValue, touch } from './_support/wizard';

// New (live-UI review 2026-10-14). LIVE message: "Invalid Email format." for abc, a@b, a@b.c, user@@x.com and "user name@x.com".
test('BE-WIZ-ADMIN-MAIL-03-INVALID-ADMIN-EMAIL-REJECTED A malformed Admin Email ID shows "Invalid Email format." and the step cannot be completed', async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  for (const bad of ['abc', 'a@b', 'a@b.c', 'user@@x.com', 'user name@x.com']) {
    await setValue(page, 'adminEmailAddress', bad);
    await touch(page, 'adminEmailAddress');
    expect.soft(await errorText(page, 'adminEmailAddress'), `message for "${bad}"`).toMatch(/invalid email/i);
  }
  await fillAdmin(w, { adminEmailAddress: 'abc' });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(advanced(w, before), 'the step cannot be completed with a malformed e-mail').toBe(false);
  expectNoWrites(w);
});
