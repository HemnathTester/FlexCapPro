import { test, expect, searchBox, openSuppliers, supplierNames } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-SEARCH-03-SEARCH-IGNORES-UPPER-AND-LOWER-CASE Searching in lower case and in upper case finds the same suppliers", async ({ page }) => {
  await openSuppliers(page);
  await searchBox(page).fill('PRODUBAI');
  await page.waitForTimeout(1500);
  const upper = await supplierNames(page);
  await searchBox(page).fill('produbai');
  await page.waitForTimeout(1500);
  expect(await supplierNames(page)).toEqual(upper);
});
