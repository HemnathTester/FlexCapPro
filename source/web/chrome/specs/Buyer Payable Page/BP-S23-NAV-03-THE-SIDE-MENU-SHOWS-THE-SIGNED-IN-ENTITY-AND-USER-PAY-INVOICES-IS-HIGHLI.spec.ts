import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-NAV-03-THE-SIDE-MENU-SHOWS-THE-SIGNED-IN-ENTITY-AND-USER-PAY-INVOICES-IS-HIGHLI The side menu shows the signed-in entity and user, Pay invoices is highlighted on its own page and on Beyond Threshold, and the browser tab is called FlexCapPro", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  const text = (await page.locator('aside, .sidebar').first().innerText()).replace(/\s+/g, ' ');
  expect(text).toContain('MILTON BUYERS DUBAI');
  expect(text).toContain('MILTON BUYERS');
  expect(await page.title()).toBe('FlexCapPro');
  const active = async () => (await page.locator('aside a.active, nav a.active, .nav-link.active').allInnerTexts()).map((t) => t.trim());
  expect(await active()).toContain('Pay invoices');
  await page.goto(BEYOND, { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Pay invoices - Beyond Threshold')).toBeVisible({ timeout: 30000 });
  expect(await active(), 'on Beyond Threshold').toContain('Pay invoices');
});
