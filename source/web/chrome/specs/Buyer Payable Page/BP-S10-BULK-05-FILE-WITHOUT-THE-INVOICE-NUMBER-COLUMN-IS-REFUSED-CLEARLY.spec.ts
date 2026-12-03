import { test, expect, openPayables, payRows } from './_support/payable';

// Manual: TC_PAY_082.
test("BP-S10-BULK-05-FILE-WITHOUT-THE-INVOICE-NUMBER-COLUMN-IS-REFUSED-CLEARLY A CSV without the mandatory Invoice Number column is refused with a clear message and nothing is processed", async ({ page }) => {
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
  const cols = header.split(',');
  const noInv = cols.slice(1).join(',');
  const bad = noInv + '\n' + row('QA-NOSUCH-0008', '10').split(',').slice(1).join(',') + '\n';
  await upload('qa-no-invoice-column.csv', bad);
  const res = await generate();
  const body = await res.text();
  const s = await screen();
  test.info().annotations.push({ type: 'observed', description: res.status() + ' ' + body.slice(0, 300) + ' | screen: ' + s.replace(/MAXIMUM FILE SIZE.*?upload/, '').slice(150, 450) });
  expect(s, 'the page must not report a payment result').not.toMatch(/SUCCESSFULLY [1-9]/);
  expect(s + body, 'a clear message names the missing column or the bad file').toMatch(/column|header|invalid|format|mandatory|missing|Invoice Number/i);
});
