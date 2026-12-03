import { test, expect, openSupport, gridRows } from './_support/help';
import fs from 'node:fs';

// Manual: TC_QSTATUS_05 (the live Action is a download icon, not a View icon). Clicking it downloads a non-empty file.
test('BHS-QS-DOWNLOAD-ACTION The Download icon on a ticket row downloads a non-empty file', async ({ page }) => {
  await openSupport(page, 'Query Status');
  const download = page.waitForEvent('download', { timeout: 15000 });
  await gridRows(page).first().locator('.action-icon').click();
  const file = await download;
  expect(file.suggestedFilename().length).toBeGreaterThan(0);
  const saved = await file.path();
  expect(fs.statSync(saved).size, 'downloaded file must not be empty').toBeGreaterThan(0);
  await expect(page.locator('.swal2-popup'), 'no error pop-up after the download').toHaveCount(0);
});
