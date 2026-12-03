import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-27-A-FILE-WITH-A-VALID-INVOICE-AN-INVENTED-INVOICE-AND-AN-OVER-AMOUNT-ROW A file with a valid invoice, an invented invoice and an over-amount row pays only the valid one", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  await must('H', 'PENDING');
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('H'), date: DATE }, { number: 'QA-NOSUCH-MIX-1', date: DATE }, { number: bulkNum('F'), date: DATE, amount: 10, pay: 20 }]), 'qa-bulk-mixed.csv');
  console.log('mixed', r.status, JSON.stringify(r.body), r.screens.join(' | '), r.final.slice(0, 800), '|', r.after.slice(0, 300));
  expect((await invoiceState(page, bulkNum('H'))).status).toBe('PAID');
  expect((await invoiceState(page, bulkNum('F'))).status, 'the over-amount invoice must stay unpaid').toBe('PENDING');
  expect(r.final + ' ' + r.after).toContain('QA-NOSUCH-MIX-1');

});
