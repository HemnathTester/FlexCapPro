import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_065.
test("BP-S4-UPL-02-VALID-CSV-IS-SCANNED-AND-ACCEPTED-FROM-THE-FILE-BROWSER A CSV chosen with \"Click here to upload\" is scanned (\"File is safe.\"), listed with its name and type, and Generate Payment File becomes enabled (it is not pressed)", async ({ page }) => {
  const seen = await blockWrites(page);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = header.split(',').map((c, i) => (i === 0 ? 'QA-NOSUCH-0001' : /amount/i.test(c) ? '1' : /date/i.test(c) ? '2026-12-31' : 'x')).join(',');
  const csv = header + '\n' + row + '\n';
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  const scan = page.waitForResponse((r) => /scan-for-malware/.test(r.url()));
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-payment.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
  expect((await (await scan).json()).message).toBe('File is safe.');
  await expect(page.getByText('qa-payment.csv')).toBeVisible();
  await expect(page.getByText('CSV Document')).toBeVisible();
  await expect(generate).toBeEnabled();
  expect(seen, 'nothing else was sent').toEqual([]);
});
