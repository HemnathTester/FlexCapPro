import { test, expect, rowsOf, searchBox, expandBtn, viewIcon, openSuppliers, supplierNames, tab } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-E2E-04-SEARCH-OPEN-ROW-VIEW-DETAILS-AND-RETURN Search a supplier, open its row, open its details, check the profile and return to the full list", async ({ page }) => {
  await openSuppliers(page);
  await searchBox(page).fill('PRODUBAI');
  await page.waitForTimeout(1500);
  await expandBtn(rowsOf(page).first()).click();
  await expect(page.getByText('Health Overview')).toBeVisible();
  await viewIcon(rowsOf(page).first()).click();
  await expect(tab(page, 'Profile')).toBeVisible({ timeout: 20000 });
  expect(await page.locator('body').innerText()).toContain('PRODUBAI AIRLINES');
  await page.locator('a[href="/freightForwarders/clients"]').first().click();
  await expect(rowsOf(page).first()).toBeVisible({ timeout: 30000 });
  expect((await supplierNames(page)).length, 'the full list is back').toBeGreaterThan(1);
});
