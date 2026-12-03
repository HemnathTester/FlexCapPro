import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-SEC-01-SCRIPT-SQL-STYLE-AND-WILDCARD-TEXT-IN-THE-SEARCH-BOX-IS-TREATED-AS-PLAIN Script, SQL-style and wildcard text in the search box is treated as plain text: no script runs, no error is shown, and the list comes back when the box is cleared", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  const errors: string[] = [];
  const bad5xx: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('response', (r) => { if (r.status() >= 500) bad5xx.push(r.status() + ' ' + r.url()); });
  page.on('dialog', async (d) => { errors.push('dialog: ' + d.message()); await d.dismiss(); });
  for (const t of ['<script>window.__x=1</script>', '<img src=x onerror=window.__x=1>', "' OR 1=1 --", "\"; DROP TABLE invoices; --", '%', '_', '\\', '{{7*7}}']) {
    await payFilter(page).fill(t);
    await page.waitForTimeout(1500);
    expect(await page.evaluate(() => (window as any).__x), 'script did not run for ' + t).toBeUndefined();
    expect(await page.locator('table tbody tr', { hasText: 'DROP TABLE' }).count()).toBe(0);
  }
  await payFilter(page).fill('');
  await page.waitForTimeout(2000);
  expect((await payShowing(page)).total).toBe(pay.invoices.length);
  expect(errors).toEqual([]);
  expect(bad5xx).toEqual([]);
});
