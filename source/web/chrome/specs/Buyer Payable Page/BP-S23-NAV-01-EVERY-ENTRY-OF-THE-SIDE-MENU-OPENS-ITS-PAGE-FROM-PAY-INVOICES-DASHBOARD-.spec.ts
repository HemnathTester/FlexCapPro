import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-NAV-01-EVERY-ENTRY-OF-THE-SIDE-MENU-OPENS-ITS-PAGE-FROM-PAY-INVOICES-DASHBOARD- Every entry of the side menu opens its page from Pay invoices: Dashboard, Pay Invoices in Bulk, Beyond Threshold, Suppliers, Reports, Admin, Help and Entity", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const want: [string, RegExp][] = [['Dashboard', /freightForwarders\/dashboard/], ['Pay Invoices in Bulk', /uploadFile/], ['Beyond Threshold', /payables\/archived/], ['Suppliers', /freightForwarders\/clients/], ['Reports', /freightForwarders\/report/], ['Admin', /freightForwarders\/admin/], ['Help', /\/help/], ['Entity', /\/entity/]];
  const bad: string[] = [];
  for (const [label, re] of want) {
    await openPayables(page);
    await page.locator('aside a, nav a').filter({ hasText: label }).first().click();
    await page.waitForURL(re, { timeout: 30000, waitUntil: 'commit' }).catch(() => undefined);
    if (!re.test(page.url())) bad.push(label + ' -> ' + page.url());
  }
  expect(bad).toEqual([]);
});
