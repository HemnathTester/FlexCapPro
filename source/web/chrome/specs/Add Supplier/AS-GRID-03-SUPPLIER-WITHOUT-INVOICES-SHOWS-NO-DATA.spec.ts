import { test, expect, rowsOf, openSuppliers, rowFacts } from './_support/supplier';
// Manual: TC-FUNC-010.
test("AS-GRID-03-SUPPLIER-WITHOUT-INVOICES-SHOWS-NO-DATA A supplier with zero invoices has the health badge NO DATA", async ({ page }) => {
  await openSuppliers(page);
  const zero = [];
  for (let i = 0; i < (await rowsOf(page).count()); i++) { const f = await rowFacts(rowsOf(page).nth(i)); if (f.invoices === 0) zero.push(f); }
  expect(zero.length, 'a supplier with zero invoices exists').toBeGreaterThan(0);
  for (const f of zero) expect(f.health, f.name).toBe('NO DATA');
});
