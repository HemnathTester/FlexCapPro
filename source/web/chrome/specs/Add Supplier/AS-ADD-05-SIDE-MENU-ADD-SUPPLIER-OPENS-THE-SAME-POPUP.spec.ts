import { test, expect, openSuppliers, addDialog, FIELD } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-ADD-05-SIDE-MENU-ADD-SUPPLIER-OPENS-THE-SAME-POPUP The Add Supplier link in the side menu opens the same Add New Supplier pop-up", async ({ page }) => {
  await openSuppliers(page);
  await page.locator('a[href$="clients#addSupplier"]').first().click();
  await expect(addDialog(page)).toContainText('Add New Supplier');
  await expect(page.locator(FIELD.name)).toBeVisible();
});
