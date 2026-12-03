import { test, expect, BIG, rowOf, expandBtn, openSuppliers } from './_support/supplier';
// Manual: TC-FUNC-009.
test("AS-GRID-02-ROW-ARROW-AGAIN-COLLAPSES-THE-PANEL Pressing the arrow of an open supplier row closes the panel again", async ({ page }) => {
  await openSuppliers(page);
  const before = await page.locator('table tbody tr').count();
  await expandBtn(rowOf(page, BIG).first()).click();
  await page.waitForTimeout(1200);
  await expandBtn(rowOf(page, BIG).first()).click();
  await page.waitForTimeout(1200);
  expect(await page.locator('table tbody tr').count()).toBe(before);
});
