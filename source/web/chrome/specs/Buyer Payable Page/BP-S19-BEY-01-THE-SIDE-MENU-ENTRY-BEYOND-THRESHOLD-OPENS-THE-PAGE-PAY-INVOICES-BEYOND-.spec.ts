import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-01-THE-SIDE-MENU-ENTRY-BEYOND-THRESHOLD-OPENS-THE-PAGE-PAY-INVOICES-BEYOND- The side menu entry Beyond Threshold opens the page \"Pay invoices - Beyond Threshold\" and asks the service for the archived list", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  await openPayables(page);
  const link = page.locator('aside a, nav a').filter({ hasText: 'Beyond Threshold' }).first();
  await expect(link).toBeVisible();
  const req = page.waitForRequest((r) => /invoice\/filter$/.test(r.url()) && r.method() === 'POST', { timeout: 30000 });
  await link.click();
  const body = JSON.parse((await req).postData() ?? '{}');
  await expect(page).toHaveURL(/payables\/archived$/);
  expect(body.archived).toBe(true);
  await expect(page.getByText('Pay invoices - Beyond Threshold')).toBeVisible();
});
