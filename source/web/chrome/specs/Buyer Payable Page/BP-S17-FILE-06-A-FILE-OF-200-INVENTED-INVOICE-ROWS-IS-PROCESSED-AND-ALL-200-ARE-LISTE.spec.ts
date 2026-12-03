import { test, expect, UPLOAD, bulkCsv, BULK_HEADER, ymd } from './_support/payable';

// Manual: extra (bulk file edge cases). Live behaviour observed 2026-10-28. Needs BP_REAL_UPLOAD=yes; no invoice can be paid by these files.
test("BP-S17-FILE-06-A-FILE-OF-200-INVENTED-INVOICE-ROWS-IS-PROCESSED-AND-ALL-200-ARE-LISTE A file of 200 invented invoice rows is processed and all 200 are listed as rejected up front", async ({ page }) => {
  test.skip(process.env.BP_REAL_UPLOAD !== 'yes', 'BP_REAL_UPLOAD=yes is not set: this script uploads a payment file (invented invoice numbers only, nothing can be paid)');
  test.setTimeout(4 * 60 * 1000);
  const rows = (n: number) => bulkCsv(Array.from({ length: n }, (_, i) => ({ number: 'QA-NOSUCH-' + i, date: ymd(new Date()) })));
  await page.goto(UPLOAD);
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  const calls: string[] = [];
  page.on('response', async (r) => { if (/payable\/upload|scan-for/.test(r.url())) calls.push(r.request().method() + ' ' + r.status() + ' ' + new URL(r.url()).pathname + ' ' + (await r.text().catch(() => '')).slice(0, 300)); });
  await page.locator('input[type=file]').setInputFiles({ name: "qa-200.csv", mimeType: "text/csv", buffer: Buffer.from(rows(200)) });
  await page.waitForTimeout(3500);
  const gen = page.getByRole('button', { name: 'Generate Payment File' });
  await expect(gen).toBeEnabled();
  await gen.click();
  await page.waitForTimeout(8000);
  await page.getByRole('dialog').getByRole('button', { name: 'OK' }).click({ timeout: 3000 }).catch(() => undefined);
  const screen = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  const all = calls.join(' || ') + ' || ' + screen;
  expect(screen).toContain('REJECTED UPFRONT 200');
  expect(screen).toContain('Rejected before processing (200)');
  expect(screen).toContain('QA-NOSUCH-0 PRODUBAI AIRLINES 10 AED Invoice not found in DB');
});
