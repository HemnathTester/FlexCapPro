import { test, expect, BIG, rowsOf, rowOf, expandBtn, viewIcon, openSuppliers, supplierNames, tab, showingLabel, showing } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-E2E-03-EXPAND-OPEN-DETAIL-PAGE-INVOICES-AND-RETURN Open a supplier row, open its detail, page through its invoices and return to the unchanged supplier list", async ({ page }) => {
  await openSuppliers(page);
  const names = await supplierNames(page);
  await expandBtn(rowOf(page, BIG).first()).click();
  await page.waitForTimeout(1200);
  await viewIcon(rowOf(page, BIG).first()).click();
  await expect(tab(page, 'Invoices')).toBeVisible({ timeout: 20000 });
  await tab(page, 'Invoices').click();
  await expect(showingLabel(page)).toBeVisible({ timeout: 25000 });
  await page.locator('.bh-pagination-number, .bh-pagination').getByText('2', { exact: true }).first().click();
  await page.waitForTimeout(2000);
  expect(await showing(page)).toMatchObject({ from: 11, to: 20 });
  await page.locator('a[href="/freightForwarders/clients"]').first().click();
  await expect(rowsOf(page).first()).toBeVisible({ timeout: 30000 });
  expect(await supplierNames(page)).toEqual(names);
});
