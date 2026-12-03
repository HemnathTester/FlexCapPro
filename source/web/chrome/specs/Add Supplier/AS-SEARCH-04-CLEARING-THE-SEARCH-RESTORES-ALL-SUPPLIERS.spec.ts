import { test, expect, searchBox, openSuppliers, supplierNames } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-SEARCH-04-CLEARING-THE-SEARCH-RESTORES-ALL-SUPPLIERS Emptying the search box brings every supplier back", async ({ page }) => {
  await openSuppliers(page);
  const all = await supplierNames(page);
  await searchBox(page).fill('PRODUBAI');
  await page.waitForTimeout(1200);
  await searchBox(page).fill('');
  await page.waitForTimeout(1500);
  expect(await supplierNames(page)).toEqual(all);
});
