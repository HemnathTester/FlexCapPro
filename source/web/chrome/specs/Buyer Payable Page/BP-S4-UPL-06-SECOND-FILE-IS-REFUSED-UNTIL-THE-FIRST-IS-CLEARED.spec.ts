import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra.
test("BP-S4-UPL-06-SECOND-FILE-IS-REFUSED-UNTIL-THE-FIRST-IS-CLEARED With one file selected a second file is refused with \"A file is already selected. Clear it before adding a new one.\" and the first file stays selected @known-defect", async ({ page }) => {
  const seen = await blockWrites(page);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = header.split(',').map((c, i) => (i === 0 ? 'QA-NOSUCH-0001' : /amount/i.test(c) ? '1' : /date/i.test(c) ? '2026-12-31' : 'x')).join(',');
  const csv = header + '\n' + row + '\n';
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-one.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
  await expect(page.getByText('qa-one.csv')).toBeVisible();
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-two.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
  await expect(page.getByText('A file is already selected. Clear it before adding a new one.')).toBeVisible();
  await expect(page.getByText('qa-one.csv')).toBeVisible();
  await expect(page.getByText('qa-two.csv')).toHaveCount(0);
  expect(seen).toEqual([]);
});
