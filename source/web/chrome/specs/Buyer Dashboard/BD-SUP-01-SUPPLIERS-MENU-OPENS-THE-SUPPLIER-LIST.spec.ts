import { test, expect, openDashboard } from './_support/dash';
// Manual: TC_SUP_NAV_01.
test("BD-SUP-01-SUPPLIERS-MENU-OPENS-THE-SUPPLIER-LIST The Suppliers menu item opens the Suppliers page with the buyer’s connected suppliers", async ({ page }) => {
  await openDashboard(page);
  await page.locator('a[href="/freightForwarders/clients"]').first().click();
  await expect(page).toHaveURL(/clients/, { timeout: 20000 });
  await expect(page.locator('tr.supplier-row').first()).toBeVisible({ timeout: 30000 });
  await expect(page.getByText('Total Suppliers')).toBeVisible();
});
