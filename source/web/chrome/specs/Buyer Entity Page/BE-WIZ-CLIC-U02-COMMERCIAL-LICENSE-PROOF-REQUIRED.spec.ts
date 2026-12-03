import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced, file } from './_support/wizard';

// Manual: TC_CLIC_U02.
test("BE-WIZ-CLIC-U02-COMMERCIAL-LICENSE-PROOF-REQUIRED Commercial License Proof is mandatory: without a file the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'clic');
  
  const before = w.saves.length;
  await proceed(w);
  const errors = await allErrors(page);
  expect(errors.some((e) => /license/i .test(e) && /required/i.test(e)), `a "required" message for the file (messages: ${errors.join(' | ')})`).toBe(true);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
