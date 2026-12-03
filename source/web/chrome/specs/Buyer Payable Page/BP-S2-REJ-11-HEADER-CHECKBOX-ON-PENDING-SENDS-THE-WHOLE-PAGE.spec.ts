import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: extra. Page-level gap review 2026-10-23 (no manual case)
test("BP-S2-REJ-11-HEADER-CHECKBOX-ON-PENDING-SENDS-THE-WHOLE-PAGE Header checkbox on the Outstanding view then Reject sends the ten invoices of the page in one request (answered locally)", async ({ page }) => {
  const puts: string[] = [];
  await page.route(/invoice\/statusUpdate/, (route) => { puts.push(route.request().postData() ?? ''); return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'answered locally', data: null }) }); });
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  const numbers = (await payRows(page)).map((r) => r['Invoice Number']);
  await page.locator('input[type=checkbox]').first().check();
  await page.waitForTimeout(1200);
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  await dlg.locator('select#reasonType').selectOption({ label: 'Rate dispute' });
  await dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first().click();
  await page.locator('.swal2-confirm').click();
  await expect.poll(() => puts.length, { timeout: 15000 }).toBe(1);
  for (const n of numbers) expect(puts[0], n).toContain(n);
  expect(numbers.length).toBeGreaterThan(5);
});
