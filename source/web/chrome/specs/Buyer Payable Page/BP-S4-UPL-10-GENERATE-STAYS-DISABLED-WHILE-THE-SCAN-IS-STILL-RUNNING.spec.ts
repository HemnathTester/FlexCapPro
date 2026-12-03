import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_068, TC_PAY_071.
test("BP-S4-UPL-10-GENERATE-STAYS-DISABLED-WHILE-THE-SCAN-IS-STILL-RUNNING While the malware scan is still running (answered 4 seconds late here) Generate Payment File is not yet enabled @known-defect", async ({ page }) => {
  await page.route(/scan-for-malware/, async (route) => { await new Promise((r) => setTimeout(r, 4000)); await route.continue(); });
  const seen = await blockWrites(page);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = header.split(',').map((c, i) => (i === 0 ? 'QA-NOSUCH-0001' : /amount/i.test(c) ? '1' : /date/i.test(c) ? '2026-12-31' : 'x')).join(',');
  const csv = header + '\n' + row + '\n';
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-payment.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
  await page.waitForTimeout(1500);
  const enabledWhileScanning = await generate.isEnabled();
  await page.waitForTimeout(4500);
  test.info().annotations.push({ type: 'observed', description: 'enabled during the scan: ' + enabledWhileScanning + '; enabled after: ' + (await generate.isEnabled()) });
  expect(enabledWhileScanning, 'Generate must wait for the scan').toBe(false);
});
