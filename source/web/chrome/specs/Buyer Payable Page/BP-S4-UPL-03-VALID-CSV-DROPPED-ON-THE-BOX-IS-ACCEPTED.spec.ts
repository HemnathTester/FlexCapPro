import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_064.
test("BP-S4-UPL-03-VALID-CSV-DROPPED-ON-THE-BOX-IS-ACCEPTED A CSV dragged and dropped on the upload box is scanned and accepted like a chosen file", async ({ page }) => {
  const seen = await blockWrites(page);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = header.split(',').map((c, i) => (i === 0 ? 'QA-NOSUCH-0001' : /amount/i.test(c) ? '1' : /date/i.test(c) ? '2026-12-31' : 'x')).join(',');
  const csv = header + '\n' + row + '\n';
  const generate = page.getByRole('button', { name: 'Generate Payment File' });
  const scan = page.waitForResponse((r) => /scan-for-malware/.test(r.url()));
  const zone = page.getByText(/drag and drop/i).first().locator('xpath=ancestor::*[self::div][1]');
  const dt = await page.evaluateHandle((content) => { const d = new DataTransfer(); d.items.add(new File([content], 'qa-drop.csv', { type: 'text/csv' })); return d; }, csv);
  await zone.dispatchEvent('drop', { dataTransfer: dt });
  expect((await (await scan).json()).message).toBe('File is safe.');
  await expect(page.getByText('qa-drop.csv')).toBeVisible();
  await expect(generate).toBeEnabled();
  expect(seen).toEqual([]);
});
