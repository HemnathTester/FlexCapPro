import { test, expect, searchBox, openSuppliers, supplierNames } from './_support/supplier';
// Manual: TC-FUNC-004.
test("AS-SEARCH-01-SEARCH-FILTERS-THE-GRID-BY-NAME Typing PRODUBAI in Search Suppliers leaves only the matching supplier rows", async ({ page }) => {
  await openSuppliers(page);
  await searchBox(page).fill('PRODUBAI');
  await page.waitForTimeout(1500);
  const names = await supplierNames(page);
  expect(names.length).toBeGreaterThan(0);
  for (const n of names) expect(n.toLowerCase()).toContain('produbai');
});
