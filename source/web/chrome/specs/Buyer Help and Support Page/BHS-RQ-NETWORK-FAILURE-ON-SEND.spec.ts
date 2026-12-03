import { test, expect, openSupport, fillQuery, attach, sendButton, subjectBox, queryBox, successPopup, files } from './_support/help';

// Failed submission: the connection drops while the ticket is sent (call aborted by the test, so no ticket can be created).
test('BHS-RQ-NETWORK-FAILURE-ON-SEND When the connection drops during Send Request no success is shown, the typed data is kept and the user is told something went wrong', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await fillQuery(page, 'SHS network failure', 'Network failure check');
  await attach(page, files.pdf());

  await page.route('**/auth/ticket/raise', (route) => route.abort('connectionreset'));
  await sendButton(page).click();
  await page.waitForTimeout(3000);

  await expect(successPopup(page).filter({ hasText: /successfully raised/i })).toHaveCount(0);
  await expect(subjectBox(page), 'Subject is kept so the user can retry').toHaveValue('SHS network failure');
  await expect(queryBox(page)).toHaveValue('Network failure check');
  const feedback = page.locator('.swal2-popup, .text-danger, .toast, [role=alert], .alert');
  await expect.soft(feedback.first(), 'the user must be told the request failed (no feedback was shown)').toBeVisible();
});
