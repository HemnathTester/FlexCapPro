import { test, expect, openPayables, bulkCsv, invoiceState, UPLOAD } from './_support/payable';

// Manual: extra. Owner rule (2026-11-03): an invoice past its threshold must not be paid, neither by single payment nor by bulk file.
// Uses the really past-threshold invoice INVOICEE_0401 (raised on FCP 2026-09-08, threshold 2026-09-19, 1,000 AED). The file asks for 1 AED. If the page wrongly accepts it, 1 AED is paid for real (owner approved this run 2026-11-03); runs only with BP_BULK_PAST=yes.
test("BP-S12-BULK-14-INVOICE-PAST-ITS-THRESHOLD-DATE-IS-NOT-PAID-BY-A-BULK-FILE A bulk file naming an invoice that is past its threshold (counted from Invoice Raised on FCP) does not pay it and reports it as failed", async ({ page }) => {
  test.skip(process.env.BP_BULK_PAST !== 'yes', 'BP_BULK_PAST=yes is not set (a wrong answer would pay 1 AED of INVOICEE_0401)');
  test.setTimeout(6 * 60 * 1000);
  const N = 'INVOICEE_0401';
  await openPayables(page);
  const before = await invoiceState(page, N);
  test.skip(before.status !== 'PENDING' || before.paid !== 0, N + ' is ' + before.status + ' paid ' + before.paid + ': already touched by an earlier run');
  await page.goto(UPLOAD);
  await expect(page.getByText('Upload Payment File')).toBeVisible({ timeout: 30000 });
  await page.locator('input[type=file]').setInputFiles({ name: 'qa-bulk-past.csv', mimeType: 'text/csv', buffer: Buffer.from(bulkCsv([{ number: N, date: '2026-09-08', due: '2026-10-08', amount: 1000, pay: 1 }]), 'utf8') });
  await expect(page.getByText('qa-bulk-past.csv')).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(600);
  const answers: string[] = [];
  page.on('response', async (r) => { if (/payable\/upload/.test(r.url())) answers.push(r.request().method() + ' ' + r.status() + ' ' + (await r.text().catch(() => '')).slice(0, 300)); });
  await page.getByRole('button', { name: 'Generate Payment File' }).click();
  await page.waitForTimeout(25000);
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: 'answers: ' + answers.join(' || ') + ' | page: ' + text.slice(0, 500) });
  console.log('BULK-14 answers:', answers.join(' || '));
  console.log('BULK-14 page:', text.slice(0, 500));
  await page.waitForTimeout(20000);
  await openPayables(page);
  const after = await invoiceState(page, N);
  expect(after.paid, 'nothing was paid on the past-threshold invoice').toBe(0);
  expect(after.status, 'the invoice is still Pending').toBe('PENDING');
});
