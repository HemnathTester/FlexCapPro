import { test, expect, openSupport, attach, fileNameBox, fileError, removeFileIcon, files } from './_support/help';

// Extra (beyond the manual list): every accepted format. The scanning state is owned by SHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH.
test('SHS-RQ-UPLOAD-ACCEPTED-FORMATS PDF, PNG, JPG and JPEG files are all accepted and show their file name', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  const candidates = [files.pdf(), files.png(), files.jpg(), files.jpg('shs-clean.jpeg')];
  for (const file of candidates) {
    await attach(page, file);
    await expect(fileError(page), `${file.name} must not show an error`).toHaveCount(0);
    await expect(fileNameBox(page), `${file.name} must show as attached`).toHaveValue(file.name);
    await expect(removeFileIcon(page)).toBeVisible();
    await removeFileIcon(page).click();
    await expect(fileNameBox(page)).toHaveValue('');
  }
});
