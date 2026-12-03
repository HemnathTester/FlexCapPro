import { test, expect, openWizardAt, expectNoWrites, errorText, proceed, advanced, fillBiz } from './_support/wizard';

// New (UI gap review 2026-10-14). KNOWN DEFECT (UAT): the Website Address accepts any text (a space inside, ftp://, plain words) and the step completes (see KI-SE-025). A web address never contains a space.
test("SE-WIZ-BIZ-WEB-06-WEBSITE-ADDRESS-WITH-A-SPACE-REJECTED A Website Address with a space inside (www.ac me.com) is rejected with a message and the step cannot be completed @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w, { websiteAddress: 'www.ac me.com' });
  const before = w.saves.length;
  await proceed(w);
  expect(await errorText(page, 'websiteAddress'), 'a message for a space inside the address').not.toBe('');
  expect(advanced(w, before), 'the step cannot be completed').toBe(false);
  expectNoWrites(w);
});
