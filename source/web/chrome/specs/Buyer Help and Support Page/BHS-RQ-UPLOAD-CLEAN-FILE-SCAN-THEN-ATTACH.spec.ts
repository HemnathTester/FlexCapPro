import { test, expect, openSupport, slowScan, fileInput, fileNameBox, removeFileIcon, fileError, files } from './_support/help';

// Manual: TC_UPLOAD_01. A clean file shows "Scanning file for malware..." and then attaches (file name plus a remove x).
// The scan is slowed by the test so the transient state can be seen.
test('BHS-RQ-UPLOAD-CLEAN-FILE-SCAN-THEN-ATTACH A clean PDF shows the "Scanning file for malware..." state, then attaches with its file name and a remove icon', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await slowScan(page, 2500);
  const scanned = page.waitForResponse((r) => /scan-for-malware/.test(r.url()));
  await fileInput(page).setInputFiles(files.pdf('Invoice_007.pdf'));
  await expect(page.getByText('Scanning file for malware...'), 'scanning state while the scan runs').toBeVisible();
  expect((await scanned).status()).toBe(200);
  await expect(page.getByText('Scanning file for malware...')).toBeHidden({ timeout: 15000 });
  await expect(fileNameBox(page)).toHaveValue('Invoice_007.pdf');
  await expect(removeFileIcon(page)).toBeVisible();
  await expect(fileError(page)).toHaveCount(0);
});
