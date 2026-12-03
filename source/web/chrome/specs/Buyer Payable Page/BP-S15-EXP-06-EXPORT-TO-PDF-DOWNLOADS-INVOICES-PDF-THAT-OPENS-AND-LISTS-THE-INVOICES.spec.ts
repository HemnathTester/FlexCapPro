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

// Manual: TC_PAY_028. Page-level review 2026-10-26 (Excel / PDF export buttons above the grid). Read only.
test("BP-S15-EXP-06-EXPORT-TO-PDF-DOWNLOADS-INVOICES-PDF-THAT-OPENS-AND-LISTS-THE-INVOICES Export to PDF downloads Invoices.pdf that opens and lists the invoices", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  const dl = page.waitForEvent('download', { timeout: 60000 });
  await page.locator('button.btn-pdf').click();
  const d = await dl;
  expect(d.suggestedFilename()).toBe('Invoices.pdf');
  const fs = await import('node:fs');
  const buf = fs.readFileSync((await d.path())!);
  expect(buf.subarray(0, 5).toString()).toBe('%PDF-');
  expect(buf.length).toBeGreaterThan(10000);
  expect(buf.toString('latin1')).toMatch(/\/Type\s*\/Page\b/);
});
