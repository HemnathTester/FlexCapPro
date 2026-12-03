import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-13B-THE-INVOICE-NUMBERS-IN-THE-EXCEL-EXPORT-OF-BEYOND-THRESHOLD-ARE-THE-INVO The invoice numbers in the Excel export of Beyond Threshold are the invoice numbers of the grid @known-defect", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const ExcelJS = (await import('exceljs')).default;
  const b = await openBeyond(page);
  const dl = page.waitForEvent('download', { timeout: 60000 });
  await page.locator('button.btn-excel').click();
  const d = await dl;
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile((await d.path())!);
  const ws = wb.worksheets[0];
  const header = (ws.getRow(1).values as any[]).slice(1).map((v) => String(v ?? ''));
  const k = header.indexOf('Invoice Number');
  const got: string[] = [];
  ws.eachRow((r, i) => { if (i > 1) got.push(String((r.values as any[]).slice(1)[k])); });
  const api = (b.invoices as any[]).map((i) => i.invoiceNumber);
  expect(api.filter((n) => !got.includes(n)), 'invoice numbers missing or changed in the file').toEqual([]);
});
