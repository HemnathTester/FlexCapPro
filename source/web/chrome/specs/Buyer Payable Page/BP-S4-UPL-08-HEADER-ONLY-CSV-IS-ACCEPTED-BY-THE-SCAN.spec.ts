import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_081. Same page behaviour as BD-UPL-06; the manual error for an empty file can only appear after Generate Payment File (real processing, not executed).
test("BP-S4-UPL-08-HEADER-ONLY-CSV-IS-ACCEPTED-BY-THE-SCAN A CSV that holds only the header row passes the scan and Generate Payment File becomes enabled; whether processing it gives an error is not checked (that needs Generate)", async ({ page }) => {
  const seen = await blockWrites(page);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = header.split(',').map((c, i) => (i === 0 ? 'QA-NOSUCH-0001' : /amount/i.test(c) ? '1' : /date/i.test(c) ? '2026-12-31' : 'x')).join(',');
  const csv = header + '\n' + row + '\n';
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-header-only.csv', mimeType: 'text/csv', buffer: Buffer.from(header + '\n') });
  await expect(page.getByText('qa-header-only.csv')).toBeVisible();
  await expect(generate).toBeEnabled();
  expect(seen).toEqual([]);
});
