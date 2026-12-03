import { test, expect, openUpload, blockWrites } from './_support/dash';

// Manual: TC_PAY_UPLOAD_06. LIVE: a CSV with the header row and no data rows passes the malware scan and Generate Payment File becomes enabled; any message about an empty file can only come after Generate (real processing), which is never pressed (owner decision 2026-10-21: no real uploads).
test("BD-UPL-06-EMPTY-PAYMENT-TEMPLATE-IS-HANDLED A CSV with a header row and no data rows is scanned as safe and accepted, and nothing is sent except the scan", async ({ page }) => {
  const seen = await blockWrites(page);
  await openUpload(page);
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await download.path())!, 'utf8').split(/\r?\n/)[0];
  const scan = page.waitForResponse((r) => /scan-for-malware/.test(r.url()));
  await page.locator('input[type=file]').setInputFiles({ name: 'empty-template.csv', mimeType: 'text/csv', buffer: Buffer.from(header + '\n') });
  expect((await (await scan).json()).message).toBe('File is safe.');
  await expect(page.getByText('empty-template.csv')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Generate Payment File' })).toBeEnabled();
  expect(seen, 'nothing was sent (the scan is allowed through)').toEqual([]);
});
