import { test, expect, openWizardAt, expectNoWrites, errorText, setValue, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_MOBILE_03.
test("SE-WIZ-BIZ-MOBILE-03-INVALID-MOBILE-NUMBER-REJECTED An invalid Mobile Number (123 / 37845abc4) is rejected with a message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { mobileNumber: "123" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "mobileNumber"), 'a message for 123').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  await setValue(page, "mobileNumber", "37845abc4");
  await proceed(w);
  {
    expect(await errorText(page, "mobileNumber"), 'a message for 37845abc4').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
