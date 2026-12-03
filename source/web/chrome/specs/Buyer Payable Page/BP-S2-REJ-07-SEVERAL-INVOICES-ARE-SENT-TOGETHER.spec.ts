import { test, expect, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAY_COLUMNS, PAYABLES, blockWrites, apiGet, BUYER_ID } from './_support/payable';

// Manual: TC_PAY_022.
test("BP-S2-REJ-07-SEVERAL-INVOICES-ARE-SENT-TOGETHER Rejecting three ticked invoices sends one request that lists all three (answered locally)", async ({ page }) => {
  const puts: string[] = [];
  await page.route(/invoice\/statusUpdate/, (route) => { puts.push(route.request().postData() ?? ''); return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ code: 200, status: 'SUCCESS', message: 'answered locally', data: null }) }); });
  await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const boxes = page.locator('table tbody input[type=checkbox]');
  const numbers = (await payRows(page)).slice(0, 3).map((r) => r['Invoice Number']);
  for (let i = 0; i < 3; i++) await boxes.nth(i).check();
  await page.locator('button', { hasText: 'INVOICE REJECT' }).first().click();
  const dlg = page.locator('[role=dialog], .modal.show').first();
  await dlg.locator('select#reasonType').selectOption({ label: 'Weight dispute' });
  await dlg.locator('button', { hasText: /^\s*Reject\s*$/ }).first().click();
  await page.locator('.swal2-confirm').click();
  await expect.poll(() => puts.length, { timeout: 15000 }).toBe(1);
  for (const n of numbers) expect(puts[0], n).toContain(n);
});
