import { test, expect, openWizardAt, proceed, fld, fillBiz, dismissMessageBox, messageBoxText } from './_support/wizard';

// New (UI gap review 2026-10-14). The server answer is simulated locally; nothing is created.
test("SE-WIZ-SAVE-01-SERVER-ERROR-SHOWS-MESSAGE-AND-KEEPS-DATA When the server fails (HTTP 500) on Save and Proceed a message is shown, the user stays on Business Info and nothing typed is lost", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w);
  await page.route(/\/auth\/users\/save$/, (r) => r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'ERROR', message: "Internal error", data: null }) }));
  await proceed(w);
  await page.waitForTimeout(800);
  expect((await messageBoxText(page)).replace(/\bOK\b/, '').trim(), 'a readable message').not.toBe('');
  await dismissMessageBox(page);
  await expect(fld(page, 'businessLegalName'), 'the typed data is still there').toHaveValue('QA AUTOMATION SUPPLIER 01');
  await expect(fld(page, 'commercialLicenseNumber')).toHaveValue('RE7437853878348');
  expect(await page.locator('.timeline-row .title.current-title').allInnerTexts(), 'still on Business Info').toEqual(['Business Info']);
  expect(w.writes, 'no other write').toEqual([]);
});
