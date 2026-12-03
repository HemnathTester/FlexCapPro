import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only, but it ENDS the Buyer session: run it last and alone (the next run signs in again).
test("BP-S23-NAV-04-THE-LOGOUT-ICON-ENDS-THE-SESSION-THE-SIGN-IN-PAGE-OPENS-AND-THE-PAY-INVO The logout icon ends the session: the sign-in page opens and the Pay invoices address no longer shows invoices", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  await page.locator('img[src*="logout"]').click();
  const yes = page.getByRole('button', { name: /yes|logout|confirm|ok/i }).first();
  if (await yes.isVisible({ timeout: 3000 }).catch(() => false)) await yes.click();
  await page.waitForURL(/signin|login/i, { timeout: 30000 });
  await page.goto(PAYABLES, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(5000);
  expect(page.url()).toMatch(/signin|login/i);
  expect(await page.locator('table tbody tr').count()).toBe(0);
  clearAuthCache();
});
