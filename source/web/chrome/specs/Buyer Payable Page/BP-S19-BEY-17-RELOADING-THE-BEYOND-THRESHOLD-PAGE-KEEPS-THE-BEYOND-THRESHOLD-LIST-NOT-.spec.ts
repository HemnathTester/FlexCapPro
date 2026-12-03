import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-17-RELOADING-THE-BEYOND-THRESHOLD-PAGE-KEEPS-THE-BEYOND-THRESHOLD-LIST-NOT- Reloading the Beyond Threshold page keeps the Beyond Threshold list (not the Pay invoices list) with the same total", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const b = await openBeyond(page);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 45000 });
  await expect(page.getByText('Pay invoices - Beyond Threshold')).toBeVisible();
  expect((await payShowing(page)).total).toBe(b.invoices.length);
  expect(page.url()).toMatch(/payables\/archived$/);
});
