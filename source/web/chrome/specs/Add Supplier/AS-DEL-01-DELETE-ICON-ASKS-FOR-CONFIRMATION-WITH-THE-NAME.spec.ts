import { test, expect, SHARED, rowOf, trashIcon, openSuppliers } from './_support/supplier';
// Manual: extra (live-UI review 2026-10-21).
test("AS-DEL-01-DELETE-ICON-ASKS-FOR-CONFIRMATION-WITH-THE-NAME The Delete icon asks \"Delete Supplier?\" and names the supplier", async ({ page }) => {
  await openSuppliers(page);
  await trashIcon(rowOf(page, SHARED).first()).click();
  const dlg = page.locator('[role=dialog], mat-dialog-container, .swal2-popup').filter({ hasText: 'Delete Supplier?' }).last();
  await expect(dlg).toBeVisible();
  await expect(dlg).toContainText(SHARED);
  await expect(dlg.getByRole('button', { name: /Yes, Delete/ })).toBeVisible();
  await expect(dlg.getByRole('button', { name: /^Cancel$/ })).toBeVisible();
});
