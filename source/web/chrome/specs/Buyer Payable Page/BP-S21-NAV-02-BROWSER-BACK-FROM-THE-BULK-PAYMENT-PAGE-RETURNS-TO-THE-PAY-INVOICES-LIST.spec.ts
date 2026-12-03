import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAYABLES, BEYOND } from './_support/payable';

// Manual: extra (gap review 2026-10-30). Read only; nothing is paid, rejected or changed.
test("BP-S21-NAV-02-BROWSER-BACK-FROM-THE-BULK-PAYMENT-PAGE-RETURNS-TO-THE-PAY-INVOICES-LIST Browser Back from the bulk payment page returns to the Pay invoices list", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  await page.locator('aside a, nav a').filter({ hasText: 'Pay Invoices in Bulk' }).first().click();
  await expect(page).toHaveURL(/uploadFile/);
  await page.goBack();
  await expect(page).toHaveURL(/payables$/);
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 45000 });
  expect((await payShowing(page)).total).toBe(pay.invoices.length);
});
