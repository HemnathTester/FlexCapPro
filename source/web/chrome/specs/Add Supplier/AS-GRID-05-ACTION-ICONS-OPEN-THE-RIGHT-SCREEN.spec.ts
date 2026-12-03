import { test, expect, SHARED, rowOf, viewIcon, editIcon, openSuppliers, editField, EDIT } from './_support/supplier';
// Manual: TC-FUNC-022. VERIFIED 2026-10-21: the View icon works; the Edit icon opens an EMPTY Add New Supplier pop-up instead of an edit form.
test("AS-GRID-05-ACTION-ICONS-OPEN-THE-RIGHT-SCREEN The View Details icon opens the supplier detail and the Edit icon opens the edit form of that supplier @known-defect", async ({ page }) => {
  await openSuppliers(page);
  await viewIcon(rowOf(page, SHARED).first()).click();
  await expect(page).toHaveURL(/clientDetail/, { timeout: 20000 });
  await openSuppliers(page);
  await editIcon(rowOf(page, SHARED).first()).click();
  await expect(editField(page, EDIT.name), 'the Edit icon opens an edit form').toBeVisible({ timeout: 8000 });
});
