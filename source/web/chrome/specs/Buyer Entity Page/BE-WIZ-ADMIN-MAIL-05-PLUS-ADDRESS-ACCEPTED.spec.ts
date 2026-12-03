import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillAdmin } from './_support/wizard';

// New (UI gap review 2026-10-14). A valid but unusual address is not refused.
test("BE-WIZ-ADMIN-MAIL-05-PLUS-ADDRESS-ACCEPTED An Admin Email ID with a plus tag (name+uat@company.com) is accepted and the step completes", async ({ page }) => {
  const w = await openWizardAt(page, 'admin');
  await fillAdmin(w, { adminEmailAddress: 'admin+uat@qaautomation.com' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'adminEmailAddress')).toBe('');
  expect(advanced(w, before), 'the step completes').toBe(true);
  expectNoWrites(w);
});
