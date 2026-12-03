import { test, expect, openSupport, fillQuery, attach, sendButton, subjectBox, queryBox, successPopup, files } from './_support/help';

// Failed submission: the server answers 500 (response replaced by the test, so no ticket is created).
test('BHS-RQ-SERVER-ERROR-ON-SEND When the server answers 500 to Send Request no success is shown, the typed data is kept and a friendly error appears', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await fillQuery(page, 'SHS server error', 'Server error check');
  await attach(page, files.pdf());

  await page.route('**/auth/ticket/raise', (route) => route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'FAILURE', message: 'Internal Server Error', data: null }) }));
  await sendButton(page).click();
  await page.waitForTimeout(3000);

  await expect(successPopup(page).filter({ hasText: /successfully raised/i })).toHaveCount(0);
  await expect(subjectBox(page)).toHaveValue('SHS server error');
  await expect(queryBox(page)).toHaveValue('Server error check');
  const shown = await page.locator('body').innerText();
  expect(shown, 'no raw stack trace or technical error may be shown').not.toMatch(/stack|exception|at \w+\.\w+ \(|<html/i);
  const feedback = page.locator('.swal2-popup, .text-danger, .toast, [role=alert], .alert');
  await expect.soft(feedback.first(), 'the user must be told the request failed (no feedback was shown)').toBeVisible();
});
