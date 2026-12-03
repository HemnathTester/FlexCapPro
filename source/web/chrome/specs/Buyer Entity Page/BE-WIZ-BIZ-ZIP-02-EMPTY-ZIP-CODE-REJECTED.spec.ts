import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_ZIP_02. LIVE: The field holds at most 10 characters.
test("BE-WIZ-BIZ-ZIP-02-EMPTY-ZIP-CODE-REJECTED An empty ZIP Code shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { zipCode: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "zipCode"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
