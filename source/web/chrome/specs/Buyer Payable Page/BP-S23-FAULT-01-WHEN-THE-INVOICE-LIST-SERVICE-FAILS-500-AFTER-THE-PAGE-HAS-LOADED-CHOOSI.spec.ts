import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-FAULT-01-WHEN-THE-INVOICE-LIST-SERVICE-FAILS-500-AFTER-THE-PAGE-HAS-LOADED-CHOOSI When the invoice list service fails (500) after the page has loaded, choosing a tile does not break the page: no raw error text, the menu still works, and the list comes back when the service does", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.route(/invoice\/filter$/, (route) => route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'ERROR', message: 'Internal Server Error' }) }));
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(3000);
  const t = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: 'during the failure: ' + t.slice(300, 700) });
  expect(t).not.toMatch(/undefined|\[object Object\]|TypeError|NaN/);
  expect(errors, 'uncaught errors').toEqual([]);
  await expect(page.locator('aside a, nav a').filter({ hasText: 'Pay Invoices in Bulk' }).first()).toBeVisible();
  await page.unroute(/invoice\/filter$/);
  await page.locator('.custom-metric-card').filter({ hasText: 'Invoices Settled' }).first().click();
  await page.waitForTimeout(3000);
  expect((await payShowing(page)).total).toBeGreaterThan(0);
});
