import { test, expect, openEntity, addDialog } from './_support/entity';

// New (live-UI review 2026-10-14). Entity Selection has its own "Add New Entity" button. Expected: it opens the Add New Entity pop-up.
// KNOWN DEFECT (UAT): the Entity Selection pop-up closes and nothing opens (see KI-SE-007).
test('SE-ENT-SELECT-03-ADD-NEW-ENTITY-IN-SELECTION-OPENS-POPUP The Add New Entity button inside Entity Selection opens the Add New Entity pop-up @known-defect', async ({ page }) => {
  await openEntity(page);
  await page.getByText('Change Entity').first().click();
  const dialog = page.locator('mat-dialog-container');
  await expect(dialog).toContainText('Entity Selection');
  await dialog.getByRole('button', { name: 'Add New Entity' }).click();
  await expect(addDialog(page), 'the Add New Entity pop-up opens').toBeVisible({ timeout: 8000 });
});
