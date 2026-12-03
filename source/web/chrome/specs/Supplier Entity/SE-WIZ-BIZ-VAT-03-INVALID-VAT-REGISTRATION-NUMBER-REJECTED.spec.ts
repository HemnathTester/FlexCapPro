import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_VAT_03.
test("SE-WIZ-BIZ-VAT-03-INVALID-VAT-REGISTRATION-NUMBER-REJECTED An invalid VAT Registration Number (VAT##123) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { vatRegistrationNumber: "VAT##123" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "vatRegistrationNumber"), 'a message for VAT##123').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
