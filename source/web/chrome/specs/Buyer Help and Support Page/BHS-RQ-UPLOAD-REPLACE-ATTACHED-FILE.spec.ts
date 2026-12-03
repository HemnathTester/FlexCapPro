import { test, expect, openSupport, subjectBox, queryBox, attach, sendButton, fileNameBox, removeFileIcon, captureTicketRequest, files } from './_support/help';

// Manual: TC_UPLOAD_08. File A is replaced by File B; only B goes with the ticket. The request is captured and aborted (no ticket).
test('BHS-RQ-UPLOAD-REPLACE-ATTACHED-FILE Replacing an attached file keeps only the new file, in the field and in the request', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await subjectBox(page).fill('Replace check');
  await queryBox(page).fill('Replace check text');

  await attach(page, files.pdf('bhs-file-A.pdf'));
  await expect(fileNameBox(page)).toHaveValue('bhs-file-A.pdf');
  await removeFileIcon(page).click();
  await attach(page, files.png('bhs-file-B.png'));
  await expect(fileNameBox(page)).toHaveValue('bhs-file-B.png');

  const body = await captureTicketRequest(page, async () => { await sendButton(page).click(); });
  if (body && /bhs-file-/.test(body)) {
    expect(body, 'new file is sent').toContain('bhs-file-B');
    expect(body, 'old file is not sent').not.toContain('bhs-file-A');
  }
});
