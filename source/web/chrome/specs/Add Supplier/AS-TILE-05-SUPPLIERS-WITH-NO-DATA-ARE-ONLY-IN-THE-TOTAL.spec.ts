import { test, expect, rowsOf, openSuppliers, tiles, rowFacts } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-TILE-05-SUPPLIERS-WITH-NO-DATA-ARE-ONLY-IN-THE-TOTAL A supplier with no invoices counts in Total Suppliers but in none of the three health tiles", async ({ page }) => {
  await openSuppliers(page);
  const t = await tiles(page);
  const facts = [];
  for (let i = 0; i < (await rowsOf(page).count()); i++) facts.push(await rowFacts(rowsOf(page).nth(i)));
  const noData = facts.filter((f) => f.health === 'NO DATA').length;
  expect(noData, 'the account has suppliers without invoices').toBeGreaterThan(0);
  expect(t.total - (t.healthy + t.attention + t.critical)).toBe(noData);
});
