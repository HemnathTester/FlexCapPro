import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_068.
test("BP-S4-UPL-04-SCAN-PROGRESS-IS-SHOWN-WHILE-THE-FILE-IS-CHECKED While the malware scan runs (answered 4 seconds late here) the page shows that the file is being scanned @known-defect", async ({ page }) => {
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
  const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: body.match(/MAXIMUM FILE SIZE.{0,160}/)?.[0] ?? '' });
  expect(body, 'a scanning message or progress is shown').toMatch(/scanning|checking|in progress|\b\d{1,2}%/i);
});
