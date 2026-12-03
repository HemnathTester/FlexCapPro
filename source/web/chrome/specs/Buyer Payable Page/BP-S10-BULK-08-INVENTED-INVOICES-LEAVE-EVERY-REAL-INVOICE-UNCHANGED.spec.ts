import { test, expect, openPayables, payRows } from './_support/payable';

// Manual: extra.
test("BP-S10-BULK-08-INVENTED-INVOICES-LEAVE-EVERY-REAL-INVOICE-UNCHANGED After the uploads of invented invoices the Payables tiles and the invoice count are exactly as before (nothing was created or paid)", async ({ page }) => {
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
  const before = await openPayables(page);
  const tiles = async () => (await page.locator('.custom-metric-card').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim());
  const tilesBefore = await tiles();
  await page.goto('/freightForwarders/uploadFile');
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-fake-rows.csv', mimeType: 'text/csv', buffer: Buffer.from(header + '\n' + row('QA-NOSUCH-0011', '10') + '\n') });
  await expect(page.getByText('qa-fake-rows.csv')).toBeVisible({ timeout: 20000 });
  await generate();
  await expect(page.getByText('Rejected before processing (1)')).toBeVisible();
  const after = await openPayables(page);
  expect(after.invoices.length).toBe(before.invoices.length);
  expect(await tiles()).toEqual(tilesBefore);
});
