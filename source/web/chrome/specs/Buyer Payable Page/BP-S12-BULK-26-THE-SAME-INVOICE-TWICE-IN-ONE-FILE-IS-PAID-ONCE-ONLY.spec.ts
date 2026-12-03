import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-26-THE-SAME-INVOICE-TWICE-IN-ONE-FILE-IS-PAID-ONCE-ONLY The same invoice twice in one file is paid once only", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  await must('J', 'PENDING');
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('J'), date: DATE }, { number: bulkNum('J'), date: DATE }]), 'qa-bulk-duplicate.csv');
  console.log('J-dup', r.status, JSON.stringify(r.body), r.screens.join(' | '), r.final.slice(0, 600), '|', r.after.slice(0, 300));
  const s = await invoiceState(page, bulkNum('J'));
  expect(s.paid, 'the invoice may be paid once, never twice').toBe(10);
  expect(s.status).toBe('PAID');

});
