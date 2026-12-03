import ExcelJS from 'exceljs';
import { test, expect, openPayables, payFilter, MP_PREFIX, mpNum } from './_support/payable';

// Manual: extra (Export to Excel after a payment). Read only. Needs the invoices paid by BP-S14 (BP_MP_PREFIX).
test("BP-S18-FX-03-EXCEL-EXPORT-OF-INVOICES-PAID-WITH-MAKE-PAYMENT-SHOWS-PAID-PENDING-STATUS-AND-PAYMENT-DATE The Excel export of the invoices paid with Make Payment shows Paid Amount 10, Pending Amount 0, Status PAID and the payment date", async ({ page }) => {
  test.skip(!MP_PREFIX, 'BP_MP_PREFIX is not set');
  test.setTimeout(4 * 60 * 1000);
  await openPayables(page);
  await payFilter(page).fill(MP_PREFIX);
  await page.waitForTimeout(2000);
  const dl = page.waitForEvent('download', { timeout: 60000 });
  await page.locator('button.btn-excel').click();
  const d = await dl;
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile((await d.path())!);
  const ws = wb.worksheets[0];
  const header = (ws.getRow(1).values as any[]).slice(1).map((v) => String(v ?? ''));
  const rows: Record<string, any>[] = [];
  ws.eachRow((r, i) => { if (i > 1) { const v = (r.values as any[]).slice(1); rows.push(Object.fromEntries(header.map((h, k) => [h, v[k] instanceof Object && 'result' in v[k] ? v[k].result : v[k]]))); } });
  for (const tag of ['MPA', 'MPB', 'MPC', 'MPE']) {
    const n = mpNum(tag);
    const r = rows.find((q) => q['Invoice Number'] === n);
    expect(r, n + ' is in the file').toBeTruthy();
    console.log(n, 'Paid', r!['Paid Amount'], 'Pending', r!['Pending Amount'], 'Status', r!['Status'], 'Payment Date', String(r!['Payment Date']));
    expect(Number(r!['Paid Amount']), n + ' Paid Amount').toBe(10);
    expect(Number(r!['Pending Amount']), n + ' Pending Amount').toBe(0);
    expect(String(r!['Status']).toUpperCase(), n + ' Status').toBe('PAID');
    const pd = r!['Payment Date'] instanceof Date ? (r!['Payment Date'] as Date).toISOString() : String(r!['Payment Date']);
    expect(pd, n + ' Payment Date').toMatch(/2026-10-26|26[-/ ]Oct[-/ ]2026|26\/10\/2026|10\/26\/2026/);
  }
});
