import { test, expect, openPayables, payRows } from './_support/payable';

// Manual: TC_PAY_070, TC_PAY_077. TC_PAY_077: the rejected-rows table lists invoice number, supplier, amount and reason.
test("BP-S10-BULK-01-INVENTED-INVOICES-ARE-REJECTED-UP-FRONT-WITH-A-REASON Generating a payment file whose invoices do not exist pays nothing: 0 successful, 0 failed payments, all rows \"Rejected before processing\" with \"Invoice not found in DB\"", async ({ page }) => {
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
  await upload('qa-fake-rows.csv', header + '\n' + row('QA-NOSUCH-0001', '10') + '\n' + row('QA-NOSUCH-0002', '20') + '\n');
  const res = await generate();
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.message).toBe('No payable invoices found in file');
  const s = await screen();
  expect(s).toContain('SUCCESSFULLY 0');
  expect(s).toContain('FAILED PAYMENTS 0');
  expect(s).toContain('REJECTED UPFRONT 2');
  expect(s).toContain('Rejected before processing (2)');
  expect(s).toContain('These invoices failed initial validation checks');
  for (const [n, a] of [['QA-NOSUCH-0001', '10'], ['QA-NOSUCH-0002', '20']]) { expect(s).toContain(n); expect(s).toMatch(new RegExp(n + ' PRODUBAI AIRLINES ' + a + ' AED Invoice not found in DB')); }
  for (const h of ['INVOICE NUMBER', 'SUPPLIER BUSINESS', 'AMOUNT', 'REMARKS / REASON']) expect(s, h).toContain(h);
});
