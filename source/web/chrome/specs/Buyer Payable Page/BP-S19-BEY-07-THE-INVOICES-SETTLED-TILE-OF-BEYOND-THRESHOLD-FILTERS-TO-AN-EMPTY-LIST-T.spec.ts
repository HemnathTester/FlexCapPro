import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-07-THE-INVOICES-SETTLED-TILE-OF-BEYOND-THRESHOLD-FILTERS-TO-AN-EMPTY-LIST-T The Invoices Settled tile of Beyond Threshold filters to an empty list that says \"No Invoices Found\"", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  await openBeyond(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Invoices Settled' }).first().click();
  await page.waitForTimeout(2500);
  expect(await payShowing(page)).toEqual({ from: 0, to: 0, total: 0 });
  await expect(page.getByText('No Invoices Found')).toBeVisible();
  await expect(page.locator('table tbody input[type=checkbox]')).toHaveCount(0);
});
