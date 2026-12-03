import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced, file } from './_support/wizard';

// Manual: TC_AOA_U02.
test("SE-WIZ-AOA-U02-ARTICLES-OF-ASSOCIATION-PROOF-REQUIRED Articles of Association Proof is mandatory: without a file the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'aoa');
  
  const before = w.saves.length;
  await proceed(w);
  const errors = await allErrors(page);
  expect(errors.some((e) => /articles/i .test(e) && /required/i.test(e)), `a "required" message for the file (messages: ${errors.join(' | ')})`).toBe(true);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
