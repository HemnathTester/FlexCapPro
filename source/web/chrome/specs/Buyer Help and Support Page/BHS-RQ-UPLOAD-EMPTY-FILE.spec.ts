import { test, expect, openSupport, attach, fileNameBox, fileError, files } from './_support/help';

// Edge: a zero-byte file. Live message: "Please select a file to upload."
test('BHS-RQ-UPLOAD-EMPTY-FILE A zero-byte file is rejected with a clear message and nothing is attached', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await attach(page, files.empty());
  await expect(fileError(page)).toHaveText(/No file was received, or the file is empty\. Please select a file that contains data and upload it again\./);
  await expect(fileNameBox(page)).toHaveValue('');
});
