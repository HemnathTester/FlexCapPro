import { test, expect, openSuppliers, supplierNames } from './_support/supplier';
// Manual: TC-FUNC-021. VERIFIED 2026-10-21: the grid has a row "MILTON BUYERS" (0 invoices, NO DATA), the buyer’s own business name shown in the page header.
test("AS-GRID-04-BUYERS-OWN-ENTITY-IS-NOT-IN-ITS-SUPPLIER-GRID The logged-in buyer’s own business does not appear as a supplier row @known-defect", async ({ page }) => {
  await openSuppliers(page);
  const own = (await supplierNames(page)).filter((n) => /^MILTON BUYERS$/i.test(n));
  expect(own, 'the buyer itself is listed as its own supplier').toEqual([]);
});
