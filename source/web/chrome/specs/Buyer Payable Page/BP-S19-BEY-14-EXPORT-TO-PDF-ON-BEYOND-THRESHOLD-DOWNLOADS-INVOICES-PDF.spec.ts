import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-14-EXPORT-TO-PDF-ON-BEYOND-THRESHOLD-DOWNLOADS-INVOICES-PDF Export to PDF on Beyond Threshold downloads Invoices.pdf", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  await openBeyond(page);
  const dl = page.waitForEvent('download', { timeout: 60000 });
  await page.locator('button.btn-pdf').click();
  const d = await dl;
  expect(d.suggestedFilename()).toBe('Invoices.pdf');
  const buf = (await import('node:fs')).readFileSync((await d.path())!);
  expect(buf.subarray(0, 4).toString()).toBe('%PDF');
});
