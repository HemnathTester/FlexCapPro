import { test, expect, addDialog, submitAdd, FIELD, openAdd } from './_support/supplier';
// Manual: TC-FUNC-018.
test("AS-ADD-01-ADD-SUPPLIER-BUTTON-OPENS-THE-ADD-NEW-SUPPLIER-POPUP Add Supplier + opens the Add New Supplier pop-up with its six fields and the Add Supplier button", async ({ page }) => {
  await openAdd(page);
  await expect(addDialog(page)).toContainText('Add New Supplier');
  for (const f of Object.values(FIELD)) await expect(page.locator(f), f).toBeVisible();
  await expect(submitAdd(page)).toContainText('Add Supplier');
});
