import { test, expect, openWizardAt, proceed, fillBiz, dismissMessageBox, messageBoxText } from './_support/wizard';

// New (UI gap review 2026-10-14). Covers the screen side of the "duplicate" cases that cannot be tested with a real save. The server answer is simulated locally.
test("BE-WIZ-SAVE-02-SERVER-REJECTION-MESSAGE-SHOWN When the server refuses the save with a reason (a repeated Commercial License Number) the reason is shown and the step is not completed", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w);
  await page.route(/\/auth\/users\/save$/, (r) => r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ code: 400, status: 'ERROR', message: "Commercial license number already exists", data: null }) }));
  await proceed(w);
  await page.waitForTimeout(800);
  expect(await messageBoxText(page), 'the reason from the server is shown').toContain('Commercial license number already exists');
  await dismissMessageBox(page);
  expect(await page.locator('.timeline-row .title.current-title').allInnerTexts(), 'still on Business Info').toEqual(['Business Info']);
  expect(w.writes, 'no other write').toEqual([]);
});
