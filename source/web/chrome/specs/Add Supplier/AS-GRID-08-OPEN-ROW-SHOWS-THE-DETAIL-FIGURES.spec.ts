import { test, expect, BIG, rowOf, expandBtn, openSuppliers } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-GRID-08-OPEN-ROW-SHOWS-THE-DETAIL-FIGURES The open row shows the settlement, pending and health figures", async ({ page }) => {
  await openSuppliers(page);
  await expandBtn(rowOf(page, BIG).first()).click();
  await page.waitForTimeout(1500);
  const text = (await page.locator('table').innerText()).replace(/\s+/g, ' ');
  for (const l of ['Balance Threshold', 'Before Due Date', 'After Threshold', 'After Due Date', 'Total Pending', 'Not Crossed Threshold', 'Pending Percentage', 'Overall Status', 'Withdrawn', 'Rejected']) expect(text, l).toContain(l);
  expect(text).toMatch(/Overall Status\s*Poor/i);
});
