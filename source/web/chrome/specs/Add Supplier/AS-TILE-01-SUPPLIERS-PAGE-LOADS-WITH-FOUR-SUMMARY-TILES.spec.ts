import { test, expect, openSuppliers, tiles } from './_support/supplier';
// Manual: TC-FUNC-001.
test("AS-TILE-01-SUPPLIERS-PAGE-LOADS-WITH-FOUR-SUMMARY-TILES The Suppliers page opens with the tiles Total Suppliers, Healthy Suppliers, Need Attention and Critical Issues", async ({ page }) => {
  await openSuppliers(page);
  const labels = ['Total Suppliers', 'Healthy Suppliers', 'Need Attention', 'Critical Issues'];
  for (const l of labels) await expect(page.locator('.stat-card').filter({ hasText: l }), l).toBeVisible();
  const t = await tiles(page);
  for (const [k, v] of Object.entries(t)) expect(Number.isNaN(v), k + ' is a number').toBe(false);
});
