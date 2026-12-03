import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, blockWrites, openRowMenu, menuItem, paymentDialog, signedOutPage, PAYABLES, BEYOND, BEYOND_COLUMNS, MP_PREFIX, mpNum, apiGet } from './_support/payable';

// Manual: extra (gap review 2026-10-30: the Beyond Threshold view of the side menu, /freightForwarders/payables/archived). Read only; nothing is paid or rejected.
test("BP-S19-BEY-09-BEYOND-THRESHOLD-CHOOSING-20-ROWS-PER-PAGE-SHOWS-SHOWING-1-TO-20-AND-REA Beyond Threshold: choosing 20 rows per page shows \"Showing 1 to 20\" and really draws 20 rows @known-defect", async ({ page }) => {
  test.setTimeout(4 * 60 * 1000);
  const b = await openBeyond(page);
  await paySize(page).selectOption('20');
  await page.waitForTimeout(3500);
  expect(await payShowing(page)).toMatchObject({ from: 1, to: 20, total: b.invoices.length });
  await expect.poll(() => page.locator('table tbody tr').count(), { timeout: 15000, message: 'the grid draws 20 rows' }).toBe(20);
});
