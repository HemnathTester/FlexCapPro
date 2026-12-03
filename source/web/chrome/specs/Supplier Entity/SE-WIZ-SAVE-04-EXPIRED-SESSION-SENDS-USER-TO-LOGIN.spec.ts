import { test, expect, openWizardAt, proceed, fillBiz, dismissMessageBox } from './_support/wizard';

// New (UI gap review 2026-10-14). The 401 is simulated locally; the real session is untouched.
test("SE-WIZ-SAVE-04-EXPIRED-SESSION-SENDS-USER-TO-LOGIN When the session has expired (HTTP 401) on Save and Proceed the user is taken to the login page", async ({ page }) => {
  const w = await openWizardAt(page, 'biz');
  await fillBiz(w);
  await page.route(/\/auth\/users\/save$/, (r) => r.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ code: 401, status: 'ERROR', message: "Unauthorized", data: null }) }));
  await proceed(w);
  await page.waitForTimeout(800);
  await dismissMessageBox(page);
  await expect(page, 'sent to the login page').toHaveURL(/login|signin/i, { timeout: 10000 });
});
