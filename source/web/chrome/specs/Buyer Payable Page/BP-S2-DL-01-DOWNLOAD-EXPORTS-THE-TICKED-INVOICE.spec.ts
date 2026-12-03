import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_027.
test("BP-S2-DL-01-DOWNLOAD-EXPORTS-THE-TICKED-INVOICE DOWNLOAD with one invoice ticked downloads invoices.zip that holds that invoice, and the request lists only that invoice number", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  const first = (await payRows(page))[0]['Invoice Number'];
  await boxes.first().check();
  const req = page.waitForRequest((r) => /download-invoice-files/.test(r.url()));
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.locator('button', { hasText: 'DOWNLOAD' }).first().click()]);
  expect((await req).postData()).toBe(JSON.stringify([first]));
  expect(download.suggestedFilename()).toBe('invoices.zip');
  const buf = (await import('node:fs')).readFileSync((await download.path())!);
  expect(buf.subarray(0, 2).toString(), 'a zip file').toBe('PK');
  expect(buf.toString('latin1'), 'the zip holds the invoice').toContain(first);
});
