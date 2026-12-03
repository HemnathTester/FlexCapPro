import { test, expect, rowsOf, openSuppliers, tiles, rowFacts } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-TILE-04-NEED-ATTENTION-AND-CRITICAL-MATCH-THE-BADGES Need Attention counts AVERAGE suppliers and Critical Issues counts POOR suppliers", async ({ page }) => {
  await openSuppliers(page);
  const facts = [];
  for (let i = 0; i < (await rowsOf(page).count()); i++) facts.push(await rowFacts(rowsOf(page).nth(i)));
  const t = await tiles(page);
  expect(t.attention, 'AVERAGE rows').toBe(facts.filter((f) => f.health === 'AVERAGE').length);
  expect(t.critical, 'POOR rows').toBe(facts.filter((f) => f.health === 'POOR').length);
});
