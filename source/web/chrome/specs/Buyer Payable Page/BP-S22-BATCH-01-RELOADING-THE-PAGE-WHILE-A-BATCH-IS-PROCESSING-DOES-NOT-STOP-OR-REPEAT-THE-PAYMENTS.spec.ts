import { test, expect, openPayables, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd, UPLOAD } from './_support/payable';

// Manual: extra (gap review 2026-10-31, was Not Executed BP-S17-NE-BULK-01). REAL PAYMENT of ten invoices raised for this purpose (tags A..J, BP_BULK_PREFIX); runs once per set of invoices.
test("BP-S22-BATCH-01-RELOADING-THE-PAGE-WHILE-A-BATCH-IS-PROCESSING-DOES-NOT-STOP-OR-REPEAT-THE-PAYMENTS Reloading the bulk page while a batch of ten invoices is being processed does not stop the batch or pay an invoice twice, and the page is usable again", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays ten invoices raised for the bulk payment checks');
  test.setTimeout(8 * 60 * 1000);
  const tags = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  await openPayables(page);
  for (const t of tags) {
    const s = await invoiceState(page, bulkNum(t));
    test.skip(s.status !== 'PENDING', bulkNum(t) + ' is ' + s.status + ', not PENDING any more (already used by an earlier run)');
  }
  const DATE = ymd(new Date());
  await page.goto(UPLOAD);
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-bulk-ten.csv', mimeType: 'text/csv', buffer: Buffer.from(bulkCsv(tags.map((t) => ({ number: bulkNum(t), date: DATE }))), 'utf8') });
  await expect(page.getByText('qa-bulk-ten.csv')).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(600);
  const upload = page.waitForResponse((r) => /payable\/upload\/\d+$/.test(r.url()) && r.request().method() === 'POST', { timeout: 60000 });
  await page.getByRole('button', { name: 'Generate Payment File' }).click();
  const res = await upload;
  const body: any = await res.json().catch(() => null);
  console.log('BATCH-01 upload', res.status(), JSON.stringify(body).slice(0, 200));
  expect(res.status()).toBe(202);
  await expect(page.getByText(/executing transactions/i)).toBeVisible({ timeout: 20000 });
  await page.waitForTimeout(3000);
  const midway = await Promise.all(tags.map(async (t) => (await invoiceState(page, bulkNum(t))).status));
  console.log('BATCH-01 states when the page is reloaded:', midway.join(','));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);
  const afterReload = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  console.log('BATCH-01 page after reload:', afterReload.slice(0, 300));
  await expect.poll(async () => (await Promise.all(tags.map(async (t) => (await invoiceState(page, bulkNum(t))).status))).filter((s) => s !== 'PAID').length, { timeout: 4 * 60 * 1000, intervals: [4000], message: 'the batch keeps running and pays every invoice' }).toBe(0);
  for (const t of tags) {
    const s = await invoiceState(page, bulkNum(t));
    expect(s.status, t).toBe('PAID');
    expect(s.paid, t + ' paid once, never twice').toBe(10);
  }
  await expect(page.getByText('Upload Payment File').or(page.getByText(/Bulk Payment Summary|Pay invoices/i)).first()).toBeVisible({ timeout: 20000 });
});
