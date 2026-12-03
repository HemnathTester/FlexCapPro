import { test, expect, openPayables, payShowing, paySize } from './_support/dash';
// Manual: TC_PAY_PAGINATION_01.
test("BD-PAY-08-PAGINATION-AND-PAGE-SIZE-WORK Page 2 shows rows 11 to 20 and choosing 50 per page shows 50 rows and updates the label @known-defect", async ({ page }) => {
  const pay = await openPayables(page);
  const total = pay.invoices.length;
  expect(await payShowing(page)).toMatchObject({ from: 1, to: 10, total });
  await page.locator('.page-number-btn').getByText('2', { exact: true }).first().click();
  await page.waitForTimeout(2000);
  expect(await payShowing(page)).toMatchObject({ from: 11, to: 20, total });
  await paySize(page).selectOption('50');
  await page.waitForTimeout(3000);
  await expect.poll(() => page.locator('table tbody tr').count(), { timeout: 20000, message: '50 rows are drawn' }).toBe(50);
  expect(await payShowing(page)).toMatchObject({ from: 1, to: 50, total });
});
