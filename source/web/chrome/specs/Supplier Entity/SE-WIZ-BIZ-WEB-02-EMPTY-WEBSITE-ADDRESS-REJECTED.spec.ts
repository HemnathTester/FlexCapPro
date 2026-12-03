import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_WEB_02.
test("SE-WIZ-BIZ-WEB-02-EMPTY-WEBSITE-ADDRESS-REJECTED An empty Website Address shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { websiteAddress: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "websiteAddress"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
