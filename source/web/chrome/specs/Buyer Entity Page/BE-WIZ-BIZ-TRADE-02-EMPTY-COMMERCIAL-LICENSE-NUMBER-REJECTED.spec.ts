import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_TRADE_02. LIVE: Live label is "Commercial License Number" (the manual says "Trade/RE Reference Number").
test("BE-WIZ-BIZ-TRADE-02-EMPTY-COMMERCIAL-LICENSE-NUMBER-REJECTED An empty Commercial License Number shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { commercialLicenseNumber: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "commercialLicenseNumber"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
