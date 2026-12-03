import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-COL-01-EVERY-GRID-CELL-OF-THE-FIRST-TEN-ROWS-OF-FIVE-VIEWS-ALL-SETTLED-PARTIALL Every grid cell of the first ten rows of five views (all, Settled, Partially Settled, Outstanding, Overdue) equals the service: Raised on FCP, Threshold Date, original dates, amounts, Credit Note, Currency, Agreed Threshold, Paid Within Threshold and Days Beyond Threshold @known-defect", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  const byNo = new Map((pay.invoices as any[]).map((i) => [i.invoiceNumber, i]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtD = (s: string) => s.slice(8, 10) + '-' + MON[Number(s.slice(5, 7)) - 1] + '-' + s.slice(0, 4);
  const fmtDT = (s: string) => page.evaluate((v) => { const d = new Date(v.replace(' ', 'T') + 'Z'); const p = (n: number) => String(n).padStart(2, '0'); const h = d.getHours() % 12 || 12; return p(d.getDate()) + '-' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + '-' + d.getFullYear() + ' ' + p(h) + ':' + p(d.getMinutes()) + ' ' + (d.getHours() < 12 ? 'AM' : 'PM'); }, s);
  const bad: string[] = [];
  let checked = 0;
  for (const tile of [null, 'Invoices Settled', 'Partially Settled', 'Outstanding Invoices', 'Overdue Invoices']) {
    if (tile) { await page.locator('.custom-metric-card').filter({ hasText: tile }).first().click(); await page.waitForTimeout(2500); }
    for (const r of await payRows(page)) {
      const i = byNo.get(r['Invoice Number']);
      if (!i) { bad.push('not in service list: ' + r['Invoice Number']); continue; }
      checked++;
      const n = r['Invoice Number'];
      const chk = (col: string, got: any, want: any) => { if (String(got) !== String(want)) bad.push(n + ' ' + col + ': grid ' + got + ' / service ' + want); };
      chk('Business Name', r['Business Name'], i.businessLegalName);
      chk('Invoice Raised on FCP', r['Invoice Raised on FCP'], await fmtDT(i.invoiceGeneratedDate));
      chk('Invoice Threshold Date', r['Invoice Threshold Date'], fmtD(i.thresholdDate));
      chk('Original Invoice Date', r['Original Invoice Date'], fmtD(i.invoiceDate));
      chk('Original Due Date', r['Original Due Date'], fmtD(i.invoiceDueDate));
      chk('Invoice Amount', parseAmount(r['Invoice Amount']), i.invoiceAmount);
      chk('Balance Amount Due', parseAmount(r['Balance Amount Due']), i.pendingAmount);
      chk('Credit Note', parseAmount(r['Credit Note']), i.discountedAmount ?? 0);
      chk('Currency', r['Currency'], i.invoiceCurrency ?? 'AED');
      chk('Agreed Threshold in Days', r['Agreed Threshold in Days'], i.agreedThresholdDays);
      chk('Paid Within Threshold Days', r['Paid Within Threshold Days'], i.thresholdDeviationDays == null ? '-' : i.thresholdDeviationDays);
      chk('Days Beyond Threshold', r['Days Beyond Threshold'], i.beyondThresholdDays ?? 0);
    }
  }
  console.log('cells checked for', checked, 'rows');
  expect(checked).toBeGreaterThan(20);
  expect(bad.slice(0, 20)).toEqual([]);
});
