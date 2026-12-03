import { test, expect, openWizardAt, proceed, fld, fillBiz, dismissMessageBox, messageBoxText } from './_support/wizard';

// New (UI gap review 2026-10-14). LIVE: a message box opens with only an OK button and no text (see KI-BE-020). The failure is simulated locally.
test("BE-WIZ-SAVE-03-NETWORK-FAILURE-SHOWS-A-MESSAGE When the connection fails on Save and Proceed the user is told so and nothing typed is lost @known-defect", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w);
  await page.route(/\/auth\/users\/save$/, (r) => r.abort('connectionfailed'));
  await proceed(w);
  await page.waitForTimeout(1200);
  expect((await messageBoxText(page)).replace(/\bOK\b/, '').trim(), 'a readable message for a lost connection').not.toBe('');
  await dismissMessageBox(page);
  await expect(fld(page, 'businessLegalName'), 'the typed data is still there').toHaveValue('QA AUTOMATION SUPPLIER 01');
  expect(w.writes, 'no other write').toEqual([]);
});
