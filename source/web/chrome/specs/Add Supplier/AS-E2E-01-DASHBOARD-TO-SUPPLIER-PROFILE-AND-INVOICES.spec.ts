import { test, expect, SHARED, SHARED_UID, rowsOf, searchBox, viewIcon, supplierNames, tab } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-E2E-01-DASHBOARD-TO-SUPPLIER-PROFILE-AND-INVOICES From the dashboard use the side menu to open Suppliers, find a supplier, open its profile and invoices and go back", async ({ page }) => {
  await page.goto('/freightForwarders/dashboard');
  await page.locator('a[href="/freightForwarders/clients"]').first().click();
  await expect(rowsOf(page).first()).toBeVisible({ timeout: 30000 });
  await searchBox(page).fill(SHARED);
  await page.waitForTimeout(1500);
  expect(await supplierNames(page)).toEqual([SHARED]);
  await viewIcon(rowsOf(page).first()).click();
  await expect(tab(page, 'Profile')).toBeVisible({ timeout: 20000 });
  expect(await page.locator('body').innerText()).toContain(SHARED_UID);
  await tab(page, 'Invoices').click();
  await expect(page.getByText('Invoices Count')).toBeVisible({ timeout: 25000 });
  await page.locator('a[href="/freightForwarders/clients"]').first().click();
  await expect(rowsOf(page).first()).toBeVisible({ timeout: 30000 });
  expect((await supplierNames(page)).length, 'the full list is back').toBeGreaterThan(1);
});
