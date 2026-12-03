import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_ADDR1_02.
test("SE-WIZ-BIZ-ADDR1-02-EMPTY-ADDRESS-LINE-1-REJECTED An empty Address Line 1 shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { address1: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "address1"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
