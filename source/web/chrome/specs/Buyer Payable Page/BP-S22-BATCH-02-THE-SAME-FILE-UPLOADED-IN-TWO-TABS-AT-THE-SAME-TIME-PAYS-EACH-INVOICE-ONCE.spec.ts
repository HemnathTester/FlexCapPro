import { test, expect, openPayables, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd, UPLOAD } from './_support/payable';

// Manual: extra (gap review 2026-10-31, was Not Executed BP-S17-NE-BULK-01). REAL PAYMENT of four invoices raised for this purpose (tags K..N, BP_BULK_PREFIX); runs once per set of invoices.
test("BP-S22-BATCH-02-THE-SAME-FILE-UPLOADED-IN-TWO-TABS-AT-THE-SAME-TIME-PAYS-EACH-INVOICE-ONCE The same payment file uploaded in two tabs at the same moment pays each invoice once only", async ({ page, context }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays four invoices raised for the bulk payment checks');
  test.setTimeout(8 * 60 * 1000);
  const tags = ['K', 'L', 'M', 'N'];
  await openPayables(page);
  for (const t of tags) {
    const s = await invoiceState(page, bulkNum(t));
    test.skip(s.status !== 'PENDING', bulkNum(t) + ' is ' + s.status + ', not PENDING any more (already used by an earlier run)');
  }
  const DATE = ymd(new Date());
  const csv = bulkCsv(tags.map((t) => ({ number: bulkNum(t), date: DATE })));
  const second = await context.newPage();
  const ready = async (p: typeof page) => {
    await p.goto(UPLOAD);
    await expect(p.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
    await p.locator('input[type=file]').setInputFiles({ name: 'qa-bulk-four.csv', mimeType: 'text/csv', buffer: Buffer.from(csv, 'utf8') });
    await expect(p.getByText('qa-bulk-four.csv')).toBeVisible({ timeout: 30000 });
    await p.waitForTimeout(600);
  };
  await ready(page);
  await ready(second);
  const answers: string[] = [];
  for (const p of [page, second]) p.on('response', async (r) => { if (/payable\/upload\/\d+$/.test(r.url()) && r.request().method() === 'POST') answers.push(r.status() + ' ' + (await r.text().catch(() => '')).slice(0, 160)); });
  await Promise.all([
    page.getByRole('button', { name: 'Generate Payment File' }).click({ noWaitAfter: true }),
    second.getByRole('button', { name: 'Generate Payment File' }).click({ noWaitAfter: true }),
  ]);
  await expect.poll(async () => (await Promise.all(tags.map(async (t) => (await invoiceState(page, bulkNum(t))).status))).filter((s) => s !== 'PAID').length, { timeout: 4 * 60 * 1000, intervals: [4000], message: 'every invoice is paid' }).toBe(0);
  await page.waitForTimeout(15000);
  console.log('BATCH-02 answers:', answers.join(' || '));
  for (const t of tags) {
    const s = await invoiceState(page, bulkNum(t));
    expect(s.status, t).toBe('PAID');
    expect(s.paid, t + ' paid once, never twice').toBe(10);
  }
  await second.close();
});
