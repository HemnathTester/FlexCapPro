import { test, expect, BIG, rowOf, expandBtn, openSuppliers, rowFacts } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-GRID-11-OPEN-ROW-FIGURES-MATCH-THE-ROW The Total Pending and Rejected figures of the open row equal the Pending and Rejected columns of the row", async ({ page }) => {
  await openSuppliers(page);
  const f = await rowFacts(rowOf(page, BIG).first());
  await expandBtn(rowOf(page, BIG).first()).click();
  await page.waitForTimeout(1500);
  const text = (await page.locator('table').innerText()).replace(/\s+/g, ' ');
  expect(Number(text.match(/Total Pending\s*(\d+)/)?.[1]), 'Total Pending').toBe(f.pending);
  expect(Number(text.match(/Health Overview.*?Rejected\s*(\d+)/)?.[1]), 'Rejected').toBe(f.rejected);
});
