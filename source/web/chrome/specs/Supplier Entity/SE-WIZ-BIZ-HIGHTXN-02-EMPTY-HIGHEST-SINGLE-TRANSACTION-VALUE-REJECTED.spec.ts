import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// Manual: TC_BIZ_HIGHTXN_02.
test("SE-WIZ-BIZ-HIGHTXN-02-EMPTY-HIGHEST-SINGLE-TRANSACTION-VALUE-REJECTED An empty Highest Single Transaction Value shows a \"required\" message and the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { highestSingleTransactionValue: null });
  const before = w.saves.length;
  await proceed(w);
  expect.soft(await errorText(page, "highestSingleTransactionValue"), 'inline "required" message').toMatch(/required/i);
  expect.soft(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
