import { test, expect, UPLOAD, bulkCsv, BULK_HEADER, ymd } from './_support/payable';

// Manual: extra (bulk file edge cases). Live behaviour observed 2026-10-28. Needs BP_REAL_UPLOAD=yes; no invoice can be paid by these files.
test("BP-S17-FILE-01-A-CSV-WHOSE-HEADER-HAS-THE-WRONG-COLUMNS-IS-REFUSED-WITH-CSV-HEADER-CO A CSV whose header has the wrong columns is refused with \"CSV header count mismatch: expected 11 columns but found 3\"", async ({ page }) => {
  test.skip(process.env.BP_REAL_UPLOAD !== 'yes', 'BP_REAL_UPLOAD=yes is not set: this script uploads a payment file (invented invoice numbers only, nothing can be paid)');
  test.setTimeout(4 * 60 * 1000);
  const rows = (n: number) => bulkCsv(Array.from({ length: n }, (_, i) => ({ number: 'QA-NOSUCH-' + i, date: ymd(new Date()) })));
  await page.goto(UPLOAD);
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const calls: string[] = [];
  page.on('response', async (r) => { if (/payable\/upload|scan-for/.test(r.url())) calls.push(r.request().method() + ' ' + r.status() + ' ' + new URL(r.url()).pathname + ' ' + (await r.text().catch(() => '')).slice(0, 300)); });
  await page.locator('input[type=file]').setInputFiles({ name: "qa-wrong-header.csv", mimeType: "text/csv", buffer: Buffer.from('Foo,Bar,Baz\n1,2,3\n') });
  await page.waitForTimeout(3500);
  const gen = page.getByRole('button', { name: 'Generate Payment File' });
  await expect(gen).toBeEnabled();
  await gen.click();
  await page.waitForTimeout(8000);
  await page.getByRole('dialog').getByRole('button', { name: 'OK' }).click({ timeout: 3000 }).catch(() => undefined);
  const screen = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  const all = calls.join(' || ') + ' || ' + screen;
  expect(all).toContain('400');
  expect(all).toContain('CSV header count mismatch: expected 11 columns but found 3');
  expect(screen).toMatch(/Upload Error|Process Interrupted/);
});
