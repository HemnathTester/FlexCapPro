import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillSignatory } from './_support/wizard';

// New (UI gap review 2026-10-14). A valid but unusual address is not refused.
test("SE-WIZ-AS-EMAIL-06-PLUS-ADDRESS-ACCEPTED An Authorized Signatory Email ID with a plus tag (name+uat@company.com) is accepted and the step completes", async ({ page }) => {
  const w = await openWizardAt(page, 'as');
  await fillSignatory(w, { email: 'rehan+uat@rehanairlines.com' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'email')).toBe('');
  expect(advanced(w, before), 'the step completes').toBe(true);
  expectNoWrites(w);
});
