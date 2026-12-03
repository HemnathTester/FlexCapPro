import { test, expect, rowsOf, openSuppliers, tiles } from './_support/supplier';
// Manual: TC-FUNC-002.
test("AS-TILE-02-TOTAL-SUPPLIERS-MATCHES-THE-GRID-ROWS The Total Suppliers tile equals the number of supplier rows in the grid", async ({ page }) => {
  await openSuppliers(page);
  const t = await tiles(page);
  expect(t.total).toBe(await rowsOf(page).count());
});
