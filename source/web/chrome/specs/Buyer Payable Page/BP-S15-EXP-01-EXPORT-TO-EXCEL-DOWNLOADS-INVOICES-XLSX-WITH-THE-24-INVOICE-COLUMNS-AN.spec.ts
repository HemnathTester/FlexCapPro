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

// Manual: TC_PAY_027. Page-level review 2026-10-26 (Excel / PDF export buttons above the grid). Read only.
test("BP-S15-EXP-01-EXPORT-TO-EXCEL-DOWNLOADS-INVOICES-XLSX-WITH-THE-24-INVOICE-COLUMNS-AN Export to Excel downloads Invoices.xlsx with the 24 invoice columns and one row for every invoice the service returned", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  const x = await exportExcel(page);
  expect(x.name).toBe('Invoices.xlsx');
  expect(x.sheet).toBe('Invoices');
  expect(x.header).toEqual(XLSX_HEAD);
  expect(x.rows).toHaveLength(pay.invoices.length);
});
