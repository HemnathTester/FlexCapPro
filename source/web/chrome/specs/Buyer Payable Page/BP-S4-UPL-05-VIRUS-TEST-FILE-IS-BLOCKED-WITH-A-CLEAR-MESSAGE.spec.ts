import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_069.
test("BP-S4-UPL-05-VIRUS-TEST-FILE-IS-BLOCKED-WITH-A-CLEAR-MESSAGE The EICAR test file is blocked by the scan with \"This file was blocked because the security scan flagged it as unsafe or corrupted...\" and Generate Payment File stays disabled", async ({ page }) => {
  const seen = await blockWrites(page);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = header.split(',').map((c, i) => (i === 0 ? 'QA-NOSUCH-0001' : /amount/i.test(c) ? '1' : /date/i.test(c) ? '2026-12-31' : 'x')).join(',');
  const csv = header + '\n' + row + '\n';
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  const scan = page.waitForResponse((r) => /scan-for-malware/.test(r.url()));
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-eicar.csv', mimeType: 'text/csv', buffer: Buffer.from('X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*') });
  expect((await scan).status()).toBe(422);
  await expect(page.getByText(/blocked because the security scan flagged it as unsafe or corrupted/)).toBeVisible();
  await expect(generate).toBeDisabled();
  await expect(page.getByText('qa-eicar.csv')).toHaveCount(0);
  expect(seen).toEqual([]);
});
