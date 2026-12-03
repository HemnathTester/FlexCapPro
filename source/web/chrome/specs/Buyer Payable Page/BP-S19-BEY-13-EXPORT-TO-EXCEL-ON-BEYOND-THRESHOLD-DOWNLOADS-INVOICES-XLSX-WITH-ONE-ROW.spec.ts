import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-13-EXPORT-TO-EXCEL-ON-BEYOND-THRESHOLD-DOWNLOADS-INVOICES-XLSX-WITH-ONE-ROW Export to Excel on Beyond Threshold downloads Invoices.xlsx with one row for each invoice of the list", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const ExcelJS = (await import('exceljs')).default;
  const b = await openBeyond(page);
  const dl = page.waitForEvent('download', { timeout: 60000 });
  await page.locator('button.btn-excel').click();
  const d = await dl;
  expect(d.suggestedFilename()).toBe('Invoices.xlsx');
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile((await d.path())!);
  const ws = wb.worksheets[0];
  const header = (ws.getRow(1).values as any[]).slice(1).map((v) => String(v ?? ''));
  let rows = 0;
  ws.eachRow((r, i) => { if (i > 1) rows++; });
  expect(rows).toBe(b.invoices.length);
});
