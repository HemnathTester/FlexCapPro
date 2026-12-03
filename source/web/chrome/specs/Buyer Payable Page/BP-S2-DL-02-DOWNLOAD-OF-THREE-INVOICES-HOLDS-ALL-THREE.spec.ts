import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S2-DL-02-DOWNLOAD-OF-THREE-INVOICES-HOLDS-ALL-THREE DOWNLOAD with three invoices ticked sends the three numbers and invoices.zip holds all three", async ({ page }) => {
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  const numbers = (await payRows(page)).slice(0, 3).map((r) => r['Invoice Number']);
  for (let i = 0; i < 3; i++) await boxes.nth(i).check();
  const req = page.waitForRequest((r) => /download-invoice-files/.test(r.url()));
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 40000 }), page.locator('button', { hasText: 'DOWNLOAD' }).first().click()]);
  expect(JSON.parse((await req).postData() ?? '[]')).toEqual(numbers);
  const zip = (await import('node:fs')).readFileSync((await download.path())!).toString('latin1');
  for (const n of numbers) expect(zip, n).toContain(n);
});
