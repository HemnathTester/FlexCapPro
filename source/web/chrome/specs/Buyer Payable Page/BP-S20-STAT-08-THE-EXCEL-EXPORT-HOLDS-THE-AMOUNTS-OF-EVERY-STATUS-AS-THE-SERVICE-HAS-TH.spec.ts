import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAYABLES, BEYOND } from './_support/payable';

// Manual: extra (gap review 2026-10-30). Read only; nothing is paid, rejected or changed.
test("BP-S20-STAT-08-THE-EXCEL-EXPORT-HOLDS-THE-AMOUNTS-OF-EVERY-STATUS-AS-THE-SERVICE-HAS-TH The Excel export holds the amounts of every status as the service has them: Invoice Amount, Paid Amount and Pending Amount of a disputed, rejected, withdrawn, offline and discounted invoice", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const ExcelJS = (await import('exceljs')).default;
  const pay = await openPayables(page);
  const dl = page.waitForEvent('download', { timeout: 90000 });
  await page.locator('button.btn-excel').click();
  const d = await dl;
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile((await d.path())!);
  const ws = wb.worksheets[0];
  const header = (ws.getRow(1).values as any[]).slice(1).map((v) => String(v ?? ''));
  const rows: Record<string, any>[] = [];
  ws.eachRow((r, i) => { if (i > 1) { const v = (r.values as any[]).slice(1); rows.push(Object.fromEntries(header.map((h, j) => [h, v[j] instanceof Object && 'result' in v[j] ? v[j].result : v[j]]))); } });
  const bad: string[] = [];
  for (const code of ['DISPUTED', 'REJECTION', 'REJECTED', 'WITHDRAWN', 'OFFLINE_PAYMENT', 'PARTIALLY_OFFLINE_PAID', 'DISCOUNT']) {
    const inv = (pay.invoices as any[]).find((i) => i.invoiceStatus === code && !/^\d|-\d+$/.test(i.invoiceNumber));
    if (!inv) continue;
    const r = rows.find((q) => q['Invoice Number'] === inv.invoiceNumber);
    if (!r) { bad.push(code + ' ' + inv.invoiceNumber + ' missing'); continue; }
    test.info().annotations.push({ type: 'observed', description: code + ' ' + inv.invoiceNumber + ' Status in Excel: ' + r['Status'] });
    if (Number(r['Invoice Amount']) !== inv.invoiceAmount) bad.push(code + ' invoice amount ' + r['Invoice Amount'] + ' vs ' + inv.invoiceAmount);
    if (Number(r['Paid Amount']) !== inv.paidAmount) bad.push(code + ' paid ' + r['Paid Amount'] + ' vs ' + inv.paidAmount);
    if (Number(r['Pending Amount']) !== inv.pendingAmount) bad.push(code + ' pending ' + r['Pending Amount'] + ' vs ' + inv.pendingAmount);
  }
  expect(bad).toEqual([]);
});
