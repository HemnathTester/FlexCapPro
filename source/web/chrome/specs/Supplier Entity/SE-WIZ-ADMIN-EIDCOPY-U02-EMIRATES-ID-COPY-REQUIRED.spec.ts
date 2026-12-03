import { test, expect, openWizardAt, expectNoWrites, allErrors, proceed, advanced, file, fillAdmin } from './_support/wizard';

// Manual: TC_ADMIN_EIDCOPY_U02.
test("SE-WIZ-ADMIN-EIDCOPY-U02-EMIRATES-ID-COPY-REQUIRED Emirates ID Copy is mandatory: without a file the step cannot be completed", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, {}, { copy: false });
  const before = w.saves.length;
  await proceed(w);
  const errors = await allErrors(page);
  expect(errors.some((e) => /copy|emirates/i .test(e) && /required/i.test(e)), `a "required" message for the file (messages: ${errors.join(' | ')})`).toBe(true);
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
