import { test, expect, openPayables, payRows } from './_support/payable';

// Manual: TC_PAY_078.
test("BP-S10-BULK-02-DOWNLOAD-CSV-HOLDS-THE-REJECTED-ROWS Download CSV on the result screen gives a CSV with the rejected invoice numbers and the reason", async ({ page }) => {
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
  await upload('qa-fake-rows.csv', header + '\n' + row('QA-NOSUCH-0003', '10') + '\n' + row('QA-NOSUCH-0004', '20') + '\n');
  await generate();
  await expect(page.getByText('Rejected before processing (2)')).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.getByText('Download CSV').first().click()]);
  expect(download.suggestedFilename()).toMatch(/\.csv$/i);
  const csv = (await import('node:fs')).readFileSync((await download.path())!, 'utf8');
  test.info().annotations.push({ type: 'observed', description: csv.slice(0, 400).replace(/\r?\n/g, ' // ') });
  for (const n of ['QA-NOSUCH-0003', 'QA-NOSUCH-0004']) expect(csv, n).toContain(n);
  expect(csv).toContain('Invoice not found in DB');
});
