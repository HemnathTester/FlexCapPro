import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-15-PAYMENT-AMOUNT-ABOVE-THE-INVOICE-AMOUNT-IS-NOT-ACCEPTED-AND-NOTHING-IS Payment amount above the invoice amount is not accepted and nothing is paid", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  await must('F', 'PENDING');
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('F'), date: DATE, amount: 10, pay: 20 }]), 'qa-bulk-over-amount.csv');
  console.log('F', r.status, JSON.stringify(r.body), r.final.slice(0, 400), '|', r.after.slice(0, 300));
  expect(r.final + ' ' + r.after).not.toMatch(/Successfully processed [1-9]/);
  const after = await invoiceState(page, bulkNum('F'));
  expect(after.status, 'the invoice must stay as it was').toBe('PENDING');
  expect(after.paid ?? 0).toBe(0);

});
