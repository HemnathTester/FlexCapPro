import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-FAULT-02-WHEN-THE-SESSION-HAS-ENDED-WHILE-THE-PAGE-IS-OPEN-THE-NEXT-ACTION-TAKES- When the session has ended while the page is open, the next action takes the user to the sign-in page or says the session ended; it does not leave a silent empty page", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  await page.context().clearCookies();
  await page.evaluate(() => { sessionStorage.clear(); localStorage.clear(); });
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(8000);
  const t = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: page.url() + ' | ' + t.slice(300, 600) });
  expect(/signin|login/i.test(page.url()) || /session|expired|sign in|log in|login|unauthor/i.test(t), 'redirected or told that the session ended').toBe(true);
});
