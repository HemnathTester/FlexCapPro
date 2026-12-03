import { test, expect, rowsOf, searchBox, openSuppliers } from './_support/supplier';
// Manual: TC-FUNC-005.
test("AS-SEARCH-02-SEARCH-WITH-NO-MATCH-SHOWS-NO-ROWS A supplier name that does not exist leaves no rows and raises no error", async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await openSuppliers(page);
  await searchBox(page).fill('ZZZNOTAREALSUPPLIER');
  await page.waitForTimeout(1500);
  expect(await rowsOf(page).count()).toBe(0);
  await expect(searchBox(page), 'the page is still usable').toBeVisible();
  expect(errors).toEqual([]);
});
