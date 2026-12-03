import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S2-DL-03-DOWNLOAD-WORKS-FOR-A-SETTLED-INVOICE-TOO DOWNLOAD works for a PAID invoice as well (the file is only read)", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Invoices Settled' }).first().click();
  await page.waitForTimeout(3000);
  const first = (await payRows(page))[0]['Invoice Number'];
  await page.locator('table tbody input[type=checkbox]').first().check();
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 40000 }), page.locator('button', { hasText: 'DOWNLOAD' }).first().click()]);
  expect(download.suggestedFilename()).toBe('invoices.zip');
  expect((await import('node:fs')).readFileSync((await download.path())!).toString('latin1')).toContain(first);
});
