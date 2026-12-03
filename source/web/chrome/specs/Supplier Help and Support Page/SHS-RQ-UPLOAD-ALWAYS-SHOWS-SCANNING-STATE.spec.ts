import { test, expect, openSupport, slowScan, fileInput, files } from './_support/help';

// Manual: TC_NOTIF_01. Every upload, accepted or refused, shows the scanning state before the result.
test('SHS-RQ-UPLOAD-ALWAYS-SHOWS-SCANNING-STATE Every upload (PDF, PNG and a refused program file) shows "Scanning file for malware..." before its result', async ({ page }) => {
  await openSupport(page, 'Raise Query');
  await slowScan(page, 2500);
  for (const file of [files.pdf('shs-scan-1.pdf'), files.png('shs-scan-2.png'), files.exe('shs-scan-3.exe')]) {
    const scanned = page.waitForResponse((r) => /scan-for-malware/.test(r.url()));
    await fileInput(page).setInputFiles(file);
    await expect(page.getByText('Scanning file for malware...'), `scanning state for ${file.name}`).toBeVisible();
    await scanned;
    await expect(page.getByText('Scanning file for malware...')).toBeHidden({ timeout: 15000 });
  }
});
