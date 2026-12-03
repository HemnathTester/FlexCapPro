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
test("BP-S15-EXP-02-EXPORT-TO-EXCEL-FOLLOWS-THE-SEARCH-BOX-ONLY-THE-INVOICES-THE-GRID-LIST Export to Excel follows the search box: only the invoices the grid lists are exported", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  await payFilter(page).fill('QABMVKSCZXZ');
  const showing = await page.getByText(/Showing \d+ to \d+ of \d+/).first().innerText();
  const total = Number(showing.match(/of (\d+)/)![1]);
  expect(total).toBeGreaterThan(0);
  const x = await exportExcel(page);
  expect(x.rows).toHaveLength(total);
  for (const r of x.rows) expect(JSON.stringify(r).toLowerCase()).toContain('qabmvkscz');
});
