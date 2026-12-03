import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-NAV-05-ON-THE-PAY-INVOICES-IN-BULK-PAGE-THE-SIDE-MENU-KEEPS-PAY-INVOICES-HIGHLI On the Pay Invoices in Bulk page the side menu keeps Pay invoices highlighted @known-defect", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  await page.locator('aside a, nav a').filter({ hasText: 'Pay Invoices in Bulk' }).first().click();
  await expect(page).toHaveURL(/uploadFile/);
  await page.waitForTimeout(1500);
  const active = (await page.locator('aside a.active, nav a.active, .nav-link.active').allInnerTexts()).map((t) => t.trim());
  expect(active, 'highlighted menu entries').toEqual(expect.arrayContaining(['Pay invoices']));
});
