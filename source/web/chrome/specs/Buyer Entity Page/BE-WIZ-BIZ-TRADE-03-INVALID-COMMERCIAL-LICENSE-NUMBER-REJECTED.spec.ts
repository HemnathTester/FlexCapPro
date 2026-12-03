import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_TRADE_03. LIVE: Live label is "Commercial License Number" (the manual says "Trade/RE Reference Number").
test("BE-WIZ-BIZ-TRADE-03-INVALID-COMMERCIAL-LICENSE-NUMBER-REJECTED An invalid Commercial License Number (RE@#$123) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { commercialLicenseNumber: "RE@#$123" });
  const before = w.saves.length;
  await proceed(w);
  {
    expect(await errorText(page, "commercialLicenseNumber"), 'a message for RE@#$123').not.toBe('');
    expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  }
  expectNoWrites(w);
});
