import { test, expect, openBeyond, openPayables, payRows, payShowing, payFilter, paySize, parseAmount, PAYABLES, BEYOND } from './_support/payable';

// Manual: extra (gap review 2026-10-30). Read only; nothing is paid, rejected or changed.
test("BP-S21-NAV-01-RELOADING-THE-PAY-INVOICES-PAGE-AFTER-CHOOSING-THE-OUTSTANDING-TILE-AND- Reloading the Pay invoices page after choosing the Outstanding tile and typing a search returns to the full list without an error", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  await page.locator('.custom-metric-card').filter({ hasText: 'Outstanding Invoices' }).first().click();
  await page.waitForTimeout(2000);
  await payFilter(page).fill('QABMV');
  await page.waitForTimeout(1500);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 45000 });
  expect((await payShowing(page)).total, 'the default list again').toBe(pay.invoices.length);
  expect(await payFilter(page).inputValue(), 'the search box is empty again').toBe('');
  expect(errors).toEqual([]);
});
