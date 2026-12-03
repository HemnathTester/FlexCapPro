import { test, expect, openSupport, attach, fileNameBox, fileError, files } from './_support/help';

// Manual: TC_UPLOAD_06. Limit: 1 MB. Live message: "File must be less than 1 MB." (the check runs in the browser; no scan call is made).
// Owner decision: the limit is "less than 1 MB". Exactly 1 MB is covered by SHS-RQ-UPLOAD-EXACTLY-1MB-REJECTED (known defect).
const MB = 1024 * 1024;

test('SHS-RQ-UPLOAD-SIZE-BOUNDARY Files below 1 MB are accepted; 1 MB plus 1 KB and 2 MB are rejected with the size message', async ({ page }) => {
  await openSupport(page, 'Raise Query');

  for (const size of [1024, MB - 1]) {
    await attach(page, files.ofSize(size));
    await expect(fileError(page), `${size} bytes must be accepted`).toHaveCount(0);
    await expect(fileNameBox(page)).toHaveValue(`shs-${size}.pdf`);
    await page.locator('.plus-icon-circle i.bi-x').click();
  }

  for (const size of [MB + 1024, 2 * MB]) {
    const scanCalls: string[] = [];
    const onRequest = (r: import('@playwright/test').Request) => { if (/scan-for-malware/.test(r.url())) scanCalls.push(r.url()); };
    page.on('request', onRequest);
    await attach(page, files.ofSize(size));
    await expect(fileError(page), `${size} bytes must be rejected`).toHaveText(/File must be less than 1 MB\./);
    await expect(fileNameBox(page)).toHaveValue('');
    page.off('request', onRequest);
    expect(scanCalls, 'an oversized file is stopped before it is sent for scanning').toHaveLength(0);
  }
});
