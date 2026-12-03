import { test, expect, openSupport, attach, fileNameBox, fileError, files } from './_support/help';

// Manual: TC_UPLOAD_05. Live message: "This file type isn't supported. Accepted formats: JPG, PDF, PNG."
test('SHS-RQ-UPLOAD-REJECTED-FORMATS Executable, text and double-extension files are rejected with the unsupported-type message and nothing is attached', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  const bad = [files.exe(), files.txt(), files.exe('shs-invoice.pdf.exe')];
  for (const file of bad) {
    await attach(page, file);
    await expect(fileError(page), `${file.name}`).toHaveText(/This file type isn't supported\. Accepted formats: JPG, PDF, PNG\./);
    await expect(fileNameBox(page), `${file.name} must not be attached`).toHaveValue('');
  }

  // A valid file afterwards clears the error.
  await attach(page, files.pdf());
  await expect(fileError(page)).toHaveCount(0);
  await expect(fileNameBox(page)).toHaveValue('shs-clean.pdf');
});
