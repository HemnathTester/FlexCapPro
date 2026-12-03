import { test, expect, openPayables, payRows } from './_support/payable';

// Manual: TC_PAY_079.
test("BP-S10-BULK-03-UPLOAD-ANOTHER-FILE-STARTS-OVER-AND-ACCEPTS-A-CORRECTED-FILE Upload Another File returns to an empty upload box with Generate disabled and accepts a new CSV (scanned \"File is safe.\")", async ({ page }) => {
  test.skip(process.env.BP_REAL_UPLOAD !== 'yes', 'BP_REAL_UPLOAD=yes is not set: this script really uploads a payment file (only invented invoice numbers, so nothing can be paid)');
  test.setTimeout(4 * 60 * 1000);
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const [sample] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), page.getByText('Click here to download sample format Payment CSV file').click()]);
  const header = (await import('node:fs')).readFileSync((await sample.path())!, 'utf8').split(/\r?\n/)[0];
  const row = (n: string, amount = '10', date = '2026-10-01', due = '2026-11-01') => [n, 'PRODUBAI AIRLINES', 'PDAMB63626', date, due, amount, amount, 'AED', 'produbaiairlines@yopmail.com', 'miltonbuyers@yopmail.com', ''].join(',');
  const upload = async (name: string, content: string) => {
    await page.locator('input[type=file]').setInputFiles({ name, mimeType: 'text/csv', buffer: Buffer.from(content) });
    await expect(page.getByText(name)).toBeVisible({ timeout: 20000 });
    await page.waitForTimeout(600);
  };
  const generate = async () => {
    const res = page.waitForResponse((r) => /payable\/upload/.test(r.url()) && r.request().method() === 'POST', { timeout: 60000 });
    await page.getByRole('button', { name: 'Generate Payment File' }).click();
    const answer = await res;
    await page.getByRole('dialog').getByRole('button', { name: 'OK' }).click({ timeout: 8000 }).catch(() => undefined);
    await expect(page.locator('.cdk-overlay-backdrop-showing')).toHaveCount(0, { timeout: 8000 }).catch(() => undefined);
    await page.waitForTimeout(500);
    return answer;
  };
  const screen = async () => (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  await upload('qa-fake-rows.csv', header + '\n' + row('QA-NOSUCH-0005', '10') + '\n');
  await generate();
  await expect(page.getByText('Rejected before processing (1)')).toBeVisible();
  await page.getByText('Upload Another File').first().click();
  await page.waitForTimeout(1500);
  await expect(page.getByText('Upload Payment File')).toBeVisible();
  await expect(page.getByText('Rejected before processing')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Generate Payment File' })).toBeDisabled();
  const scan = page.waitForResponse((r) => /scan-for-malware/.test(r.url()));
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-corrected.csv', mimeType: 'text/csv', buffer: Buffer.from(header + '\n' + row('QA-NOSUCH-0006', '10') + '\n') });
  expect((await (await scan).json()).message).toBe('File is safe.');
  await expect(page.getByRole('button', { name: 'Generate Payment File' })).toBeEnabled();
});
