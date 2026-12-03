import { test, expect, openSupport, chooseType, fillQuery, sendButton, ticketCalls } from './_support/help';

// Manual TC_UPLOAD_03 (corrected 2026-10-13, owner decision): the file upload is NOT optional. A ticket cannot be raised without a file
// ("Attachment is required."; Send stays disabled for a chosen type until a file is attached).
test('BHS-RQ-ATTACHMENT-REQUIRED A ticket cannot be raised without an attachment: the file upload is mandatory', async ({ page }) => {
  await openSupport(page, 'Raise Query');

  const calls = await ticketCalls(page, async () => {
    // Default type: Send is enabled once Subject and query are filled, but sending is refused.
    await fillQuery(page, 'No attachment A', 'Query without a file');
    await expect(sendButton(page)).toBeEnabled();
    await sendButton(page).click();
    await expect(page.getByText('Attachment is required.')).toBeVisible();

    // After choosing a specific type, Send stays unavailable until a file is attached.
    await chooseType(page, 'Bank Account Update');
    await fillQuery(page, 'No attachment B', 'Query without a file');
    await expect(sendButton(page)).toBeDisabled();
    await sendButton(page).click({ force: true, timeout: 2000 }).catch(() => undefined);
    await page.waitForTimeout(1000);
  }, { block: true });

  expect(calls, 'no ticket request may be sent without an attachment').toBe(0);
  await expect(page.locator('.swal2-popup')).toHaveCount(0);
});
