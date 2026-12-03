import { test, expect, SHARED, SHARED_UID, editField, EDIT, openEdit } from './_support/supplier';
// Manual: TC-FUNC-016. VERIFIED 2026-10-21: the form opens EMPTY. The call that should fill it, GET /auth/users/getBuyerDetailsByBuyerId, answers 403.
test("AS-EDIT-01-EDIT-FORM-OPENS-PREFILLED-WITH-THE-SUPPLIER-DATA Edit Supplier opens the Update Details form already filled with the supplier’s current values @known-defect", async ({ page }) => {
  await openEdit(page, SHARED);
  await expect(editField(page, EDIT.name), 'Business Name is pre-filled').toHaveValue(SHARED);
  await expect(editField(page, EDIT.uid)).toHaveValue(SHARED_UID);
  await expect(editField(page, EDIT.country)).toHaveValue('United Arab Emirates');
});
