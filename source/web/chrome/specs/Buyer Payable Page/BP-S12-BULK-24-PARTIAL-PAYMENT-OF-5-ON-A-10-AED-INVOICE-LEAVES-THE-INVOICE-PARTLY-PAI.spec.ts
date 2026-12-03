import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-24-PARTIAL-PAYMENT-OF-5-ON-A-10-AED-INVOICE-LEAVES-THE-INVOICE-PARTLY-PAI Partial payment of 5 on a 10 AED invoice leaves the invoice partly paid with 5 outstanding", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  await must('E', 'PENDING');
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('E'), date: DATE, amount: 10, pay: 5, reason: 'QA partial payment' }]), 'qa-bulk-partial.csv');
  console.log('E-partial', r.status, JSON.stringify(r.body), r.final.slice(0, 500), '|', r.after.slice(0, 300));
  const s = await invoiceState(page, bulkNum('E'));
  console.log('E state', JSON.stringify(s));
  expect(r.final + ' ' + r.after).toMatch(/Successfully processed 1 invoices/);
  expect(s.paid).toBe(5);
  expect(s.status).not.toBe('PAID');

});
