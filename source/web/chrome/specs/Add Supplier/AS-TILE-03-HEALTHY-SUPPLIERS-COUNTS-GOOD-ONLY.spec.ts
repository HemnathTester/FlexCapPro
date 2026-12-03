import { test, expect, rowsOf, openSuppliers, tiles, rowFacts } from './_support/supplier';
// Manual: TC-FUNC-003.
test("AS-TILE-03-HEALTHY-SUPPLIERS-COUNTS-GOOD-ONLY The Healthy Suppliers tile equals the number of suppliers with the GOOD badge", async ({ page }) => {
  await openSuppliers(page);
  const facts = [];
  for (let i = 0; i < (await rowsOf(page).count()); i++) facts.push(await rowFacts(rowsOf(page).nth(i)));
  const good = facts.filter((f) => f.health === 'GOOD').length;
  expect((await tiles(page)).healthy).toBe(good);
});
