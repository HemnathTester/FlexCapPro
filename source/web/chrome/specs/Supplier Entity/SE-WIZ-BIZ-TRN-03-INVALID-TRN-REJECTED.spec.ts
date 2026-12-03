import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_TRN_03. LIVE: Live label is "Tax Registration Number (TRN)"; the message reads "TRN is required.".
test("SE-WIZ-BIZ-TRN-03-INVALID-TRN-REJECTED An invalid TRN (REH939) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { businessTrn: "REH939" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "businessTrn"), 'a message for REH939').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
