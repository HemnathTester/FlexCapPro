import { test, expect, rowsOf, openSuppliers, rowFacts } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-GRID-10-ROW-FIGURES-ARE-CONSISTENT In every supplier row Paid and Pending do not exceed Total Invoices and Overdue does not exceed Pending", async ({ page }) => {
  await openSuppliers(page);
  const facts = [];
  for (let i = 0; i < (await rowsOf(page).count()); i++) facts.push(await rowFacts(rowsOf(page).nth(i)));
  for (const f of facts) {
    expect(f.paid, f.name + ' paid <= total').toBeLessThanOrEqual(f.invoices);
    expect(f.pending, f.name + ' pending <= total').toBeLessThanOrEqual(f.invoices);
    expect(f.overdue, f.name + ' overdue <= pending').toBeLessThanOrEqual(f.pending);
    expect(f.rejected, f.name + ' rejected <= total').toBeLessThanOrEqual(f.invoices);
  }
});
