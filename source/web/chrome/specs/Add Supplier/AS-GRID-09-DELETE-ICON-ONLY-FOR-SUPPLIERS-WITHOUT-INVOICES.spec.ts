import { test, expect, rowsOf, trashIcon, openSuppliers, rowFacts } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-GRID-09-DELETE-ICON-ONLY-FOR-SUPPLIERS-WITHOUT-INVOICES Only suppliers with zero invoices have the Delete icon", async ({ page }) => {
  await openSuppliers(page);
  for (let i = 0; i < (await rowsOf(page).count()); i++) {
    const row = rowsOf(page).nth(i);
    const f = await rowFacts(row);
    expect(await trashIcon(row).count(), f.name + ' (' + f.invoices + ' invoices)').toBe(f.invoices === 0 ? 1 : 0);
  }
});
