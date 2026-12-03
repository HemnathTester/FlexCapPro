import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAYABLES, BEYOND } from './_support/payable';

// Manual: extra (gap review 2026-10-30). Read only; nothing is paid, rejected or changed.
test("BP-S21-NAV-03-BROWSER-BACK-FROM-BEYOND-THRESHOLD-RETURNS-TO-THE-PAY-INVOICES-LIST-AND- Browser Back from Beyond Threshold returns to the Pay invoices list, and the side menu entry Pay invoices leads back with the main list", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  await page.locator('aside a, nav a').filter({ hasText: 'Beyond Threshold' }).first().click();
  await expect(page).toHaveURL(/payables\/archived/);
  await expect(page.getByText('Pay invoices - Beyond Threshold')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/payables$/);
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 45000 });
  expect((await payShowing(page)).total).toBe(pay.invoices.length);
  await page.locator('aside a, nav a').filter({ hasText: 'Beyond Threshold' }).first().click();
  await expect(page).toHaveURL(/payables\/archived/);
  await page.locator('aside a, nav a').filter({ hasText: 'Pay invoices' }).first().click();
  await expect(page).toHaveURL(/payables$/);
  await expect(page.getByText('Pay invoices - Beyond Threshold')).toHaveCount(0);
});
