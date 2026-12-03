import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// New (UI gap review 2026-10-14). A complete web address, not only the www form.
test("SE-WIZ-BIZ-WEB-05-HTTPS-WEBSITE-ADDRESS-ACCEPTED A Website Address that starts with https:// is accepted and the step completes", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { websiteAddress: 'https://www.acme.com' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'websiteAddress')).toBe('');
  expect(advanced(w, before), 'the step completes').toBe(true);
  expectNoWrites(w);
});
