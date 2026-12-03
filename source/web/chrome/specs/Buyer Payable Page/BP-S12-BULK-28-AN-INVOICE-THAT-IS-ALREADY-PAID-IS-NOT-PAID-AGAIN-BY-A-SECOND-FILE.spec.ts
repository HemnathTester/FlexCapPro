import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-28-AN-INVOICE-THAT-IS-ALREADY-PAID-IS-NOT-PAID-AGAIN-BY-A-SECOND-FILE An invoice that is already paid is not paid again by a second file", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  const a = await invoiceState(page, bulkNum('A'));
  test.skip(a.status !== 'PAID', 'invoice ' + bulkNum('A') + ' is not paid yet');
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('A'), date: DATE }]), 'qa-bulk-already-paid.csv');
  console.log('A-again', r.status, JSON.stringify(r.body), r.final.slice(0, 500), '|', r.after.slice(0, 300));
  const s = await invoiceState(page, bulkNum('A'));
  expect(s.paid, 'a paid invoice must not be charged again').toBe(10);
  expect(r.final + ' ' + r.after).not.toMatch(/Successfully processed [1-9]/);

});
