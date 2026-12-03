import { test, expect, rowsOf, addDialog, closeAdd } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-E2E-02-DASHBOARD-TO-ADD-SUPPLIER-POPUP-AND-BACK From the dashboard the Add Supplier menu link opens the pop-up on the Suppliers page and the X closes it", async ({ page }) => {
  await page.goto('/freightForwarders/dashboard');
  await page.locator('a[href="/freightForwarders/clients"]').first().click();
  await expect(rowsOf(page).first()).toBeVisible({ timeout: 30000 });
  await page.locator('a[href$="clients#addSupplier"]').first().click();
  await expect(addDialog(page)).toContainText('Add New Supplier', { timeout: 20000 });
  await expect(page).toHaveURL(/clients/);
  await closeAdd(page).click();
  await expect(addDialog(page)).toHaveCount(0);
  await expect(rowsOf(page).first()).toBeVisible();
});
