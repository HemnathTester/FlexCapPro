import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// New (UI gap review 2026-10-14). KNOWN DEFECT (UAT): the Website Address accepts any text (a space inside, ftp://, plain words) and the step completes (see KI-SE-025). Only http / https / www addresses are websites.
test("SE-WIZ-BIZ-WEB-07-NON-WEB-ADDRESS-REJECTED A Website Address that is not a web address (ftp://acme.com) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { websiteAddress: 'ftp://acme.com' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'websiteAddress'), 'a message for ftp://').not.toBe('');
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
