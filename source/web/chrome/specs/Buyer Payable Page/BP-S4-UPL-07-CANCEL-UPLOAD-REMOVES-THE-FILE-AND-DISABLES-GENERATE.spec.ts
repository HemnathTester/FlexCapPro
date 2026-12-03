import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra.
test("BP-S4-UPL-07-CANCEL-UPLOAD-REMOVES-THE-FILE-AND-DISABLES-GENERATE Cancel Upload removes the chosen file and Generate Payment File is disabled again", async ({ page }) => {
  const seen = await blockWrites(page);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = header.split(',').map((c, i) => (i === 0 ? 'QA-NOSUCH-0001' : /amount/i.test(c) ? '1' : /date/i.test(c) ? '2026-12-31' : 'x')).join(',');
  const csv = header + '\n' + row + '\n';
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-one.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
  await expect(generate).toBeEnabled();
  await page.getByText(/Cancel Upload/i).first().click();
  await expect(page.getByText('qa-one.csv')).toHaveCount(0);
  await expect(generate).toBeDisabled();
  expect(seen).toEqual([]);
});
