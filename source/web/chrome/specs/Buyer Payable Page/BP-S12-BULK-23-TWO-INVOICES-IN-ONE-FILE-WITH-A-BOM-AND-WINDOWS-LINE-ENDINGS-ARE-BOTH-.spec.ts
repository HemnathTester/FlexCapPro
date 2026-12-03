import { test, expect, openPayables, bulkUpload, bulkCsv, bulkNum, BULK_PREFIX, invoiceState, ymd } from './_support/payable';

test("BP-S12-BULK-23-TWO-INVOICES-IN-ONE-FILE-WITH-A-BOM-AND-WINDOWS-LINE-ENDINGS-ARE-BOTH- Two invoices in one file with a BOM and Windows line endings are both paid", async ({ page }) => {
  test.skip(!BULK_PREFIX, 'BP_BULK_PREFIX is not set: this script really pays invoices raised for the bulk payment checks (node cli/raise-test-invoice.mjs)');
  test.setTimeout(6 * 60 * 1000);
  await openPayables(page);
  const DATE = ymd(new Date());
  const must = async (tag: string, status: string) => { const s = await invoiceState(page, bulkNum(tag)); test.skip(s.status !== status, 'invoice ' + bulkNum(tag) + ' is ' + s.status + ', not ' + status + ' any more (already used by an earlier run)'); return s; };
  await must('B', 'PENDING'); await must('C', 'PENDING');
  const r = await bulkUpload(page, bulkCsv([{ number: bulkNum('B'), date: DATE }, { number: bulkNum('C'), date: DATE }], { bom: true, crlf: true }), 'qa-bulk-two.csv');
  console.log('B+C', r.status, JSON.stringify(r.body), r.screens.join(' | '), r.final.slice(0, 500), '|', r.after.slice(0, 300));
  expect(r.status).toBe(202);
  expect(r.screens.join(' ')).toMatch(/executing transactions for 2 invoices/i);
  expect(r.final + ' ' + r.after).toMatch(/Successfully processed 2 invoices/);
  for (const t of ['B', 'C']) { const s = await invoiceState(page, bulkNum(t)); expect(s.status, t).toBe('PAID'); expect(s.paid).toBe(10); }

});
