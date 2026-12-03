import ExcelJS from 'exceljs';
import { test, expect, openPayables, payFilter, apiGet } from './_support/payable';

const XLSX_HEAD = ['Business Name', 'Email', 'Invoice Number', 'Invoice Date', 'Invoice Due Date', 'Invoice Amount', 'Paid Amount', 'Pending Amount', 'Payment Date', 'Invoice Generated Date', 'Currency', 'Due Days', 'Threshold Date', 'Status', 'Offline Settled Amount', 'Online Paid Amount', 'Reconciled Amount', 'Pending Reconciliation Amount', 'Discounted Amount', 'Agreed Pay Day Deviation', 'Threshold Deviation Days', 'Settled Date', 'Agreed Pay Days', 'Settled Days'];
async function exportExcel(page: import('@playwright/test').Page) {
  const dl = page.waitForEvent('download', { timeout: 60000 });
  await page.locator('button.btn-excel').click();
  const d = await dl;
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile((await d.path())!);
  const ws = wb.worksheets[0];
  const header = (ws.getRow(1).values as any[]).slice(1).map((v) => String(v ?? ''));
  const rows: Record<string, any>[] = [];
  ws.eachRow((r, i) => { if (i > 1) { const v = (r.values as any[]).slice(1); rows.push(Object.fromEntries(header.map((h, k) => [h, v[k] instanceof Object && 'result' in v[k] ? v[k].result : v[k]]))); } });
  return { name: d.suggestedFilename(), sheet: ws.name, header, rows };
}

// Manual: extra. Page-level review 2026-10-26 (Excel / PDF export buttons above the grid). Read only.
test("BP-S15-EXP-04-IN-THE-EXCEL-FILE-THE-AMOUNT-COLUMNS-OFFLINE-SETTLED-ONLINE-PAID-RECON @known-defect In the Excel file the amount columns Offline Settled, Online Paid, Reconciled and Pending Reconciliation hold amounts, not the date 01-Jan-2000", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  const x = await exportExcel(page);
  const bad = x.rows.filter((r) => ['Offline Settled Amount', 'Online Paid Amount', 'Reconciled Amount', 'Pending Reconciliation Amount'].some((c) => r[c] instanceof Date || /Jan.*2000|2000-01-01/.test(String(r[c]))));
  expect(bad.length, 'rows whose amount columns hold 01-Jan-2000: ' + bad.length + ' of ' + x.rows.length + ' (first: ' + (bad[0]?.['Invoice Number'] ?? '-') + ')').toBe(0);
});
