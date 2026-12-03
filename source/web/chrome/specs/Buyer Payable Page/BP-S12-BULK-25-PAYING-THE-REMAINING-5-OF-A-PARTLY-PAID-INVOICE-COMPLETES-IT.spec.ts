import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-25-PAYING-THE-REMAINING-5-OF-A-PARTLY-PAID-INVOICE-COMPLETES-IT Paying the remaining 5 of a partly paid invoice completes it", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  const s0 = await invoiceState(page, bulkNum('E'));
  test.skip(!(s0.paid === 5), 'invoice ' + bulkNum('E') + ' is not partly paid with 5 (run BULK-24 first)');
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('E'), date: DATE, amount: 10, pay: 5, reason: 'QA remaining payment' }]), 'qa-bulk-remaining.csv');
  console.log('E-rest', r.status, JSON.stringify(r.body), r.final.slice(0, 500), '|', r.after.slice(0, 300));
  const s = await invoiceState(page, bulkNum('E'));
  expect(s.status).toBe('PAID');
  expect(s.paid).toBe(10);

});
