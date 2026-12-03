import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAYABLES, BEYOND } from './_support/payable';

// Manual: extra (gap review 2026-10-30). Read only; nothing is paid, rejected or changed.
test("BP-S20-STAT-09-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-THE-PAY-INVOICES-PAGE-ARE-THE The invoice numbers in the Excel export of the Pay invoices page are the invoice numbers of the grid, all 1,200 and more of them @known-defect", async ({ page }) => {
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
  const k = header.indexOf('Invoice Number');
  const got = new Set<string>();
  ws.eachRow((r, i) => { if (i > 1) got.add(String((r.values as any[]).slice(1)[k])); });
  const missing = (pay.invoices as any[]).map((i) => i.invoiceNumber).filter((n) => !got.has(n));
  test.info().annotations.push({ type: 'observed', description: 'changed or missing: ' + missing.join(', ') });
  expect(missing, 'invoice numbers changed or missing in the file').toEqual([]);
});
