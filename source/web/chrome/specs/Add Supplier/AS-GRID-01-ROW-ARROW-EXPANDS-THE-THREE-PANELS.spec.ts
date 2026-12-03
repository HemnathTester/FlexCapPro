import { test, expect, BIG, rowOf, expandBtn, openSuppliers } from './_support/supplier';
// Manual: TC-FUNC-008. LIVE: only the arrow at the start of the row opens it; clicking the supplier name does nothing (OQ-AS-2).
test("AS-GRID-01-ROW-ARROW-EXPANDS-THE-THREE-PANELS Opening a supplier row shows Settlement Timeline, Pending Analysis and Health Overview", async ({ page }) => {
  await openSuppliers(page);
  const before = await page.locator('table tbody tr').count();
  await expandBtn(rowOf(page, BIG).first()).click();
  await page.waitForTimeout(1500);
  expect(await page.locator('table tbody tr').count(), 'an extra detail row appears').toBe(before + 1);
  const text = (await page.locator('table').innerText()).replace(/\s+/g, ' ');
  for (const p of ['Settlement Timeline', 'Pending Analysis', 'Health Overview']) expect(text, p).toContain(p);
});
