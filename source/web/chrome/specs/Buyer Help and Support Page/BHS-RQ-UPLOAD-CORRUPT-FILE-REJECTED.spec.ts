import { test, expect, openSupport, attach, fileNameBox, files } from './_support/help';

// Manual: TC_UPLOAD_07 expects a corrupted file to be rejected. KNOWN DEFECT (UAT): a 6-byte file named .pdf that is not a PDF
// passes the malware scan and is attached, so it would be sent with the ticket.
test('BHS-RQ-UPLOAD-CORRUPT-FILE-REJECTED A corrupted file with a PDF extension is rejected instead of being attached @known-defect', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await attach(page, files.corrupt());
  await expect(fileNameBox(page), 'a corrupted file must not be attached').toHaveValue('');
});
