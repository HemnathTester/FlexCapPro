import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, proceed, advanced, fillSignatory } from './_support/wizard';

// Manual: TC_AS_EMAIL_03.
test("BE-WIZ-AS-EMAIL-03-INVALID-EMAIL-REJECTED An invalid Email (user@ / user.com) is rejected with a message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { email: "user@" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "email"), 'a message for user@').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  await setValue(page, "email", "user.com");
  await proceed(w);
  {
    expect(await errorText(page, "email"), 'a message for user.com').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
