import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-18-WRONG-PAYMENT-CURRENCY-IN-THE-FILE-IS-NOT-PAID Wrong payment currency in the file is not paid", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  await must('I', 'PENDING');
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('I'), date: DATE, currency: 'USD' }]), 'qa-bulk-wrong-currency.csv');
  console.log('I-cur', r.status, JSON.stringify(r.body), r.final.slice(0, 400), '|', r.after.slice(0, 300));
  expect(r.final + ' ' + r.after).not.toMatch(/Successfully processed [1-9]/);
  const after = await invoiceState(page, bulkNum('I'));
  expect(after.status, 'the invoice must stay as it was').toBe('PENDING');
  expect(after.paid ?? 0).toBe(0);

});
