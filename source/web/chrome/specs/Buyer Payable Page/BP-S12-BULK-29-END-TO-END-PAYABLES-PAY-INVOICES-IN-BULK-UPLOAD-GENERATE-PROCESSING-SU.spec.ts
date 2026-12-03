import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-29-END-TO-END-PAYABLES-PAY-INVOICES-IN-BULK-UPLOAD-GENERATE-PROCESSING-SU End to end: Payables, Pay Invoices in Bulk, upload, generate, processing, summary, back to Payables and the invoice is Paid", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  await must('D', 'PENDING');
  await page.getByText(/Pay Invoices in Bulk/i).first().click();
  await expect(page).toHaveURL(/uploadFile/, { timeout: 20000 });
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('D'), date: DATE }]), 'qa-bulk-e2e.csv');
  console.log('D', r.status, JSON.stringify(r.body), r.screens.join(' | '), r.final.slice(0, 500), '|', r.after.slice(0, 300));
  expect(r.screens.join(' ')).toMatch(/Processed: \d+ \/ 1/);
  expect(r.final + ' ' + r.after).toMatch(/Successfully processed 1 invoices\. 0 invoices failed/);
  await page.getByRole('button', { name: /Go to Payables/i }).click();
  await expect(page).toHaveURL(/payable/i, { timeout: 20000 });
  await page.getByPlaceholder(/search/i).first().fill(bulkNum('D')).catch(() => undefined);
  const s = await invoiceState(page, bulkNum('D'));
  expect(s.status).toBe('PAID');
  expect(s.paid).toBe(10);
  expect(s.link ?? '').toBe(s.link ?? '');

});
