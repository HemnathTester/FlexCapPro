import { test, expect, openEntity } from './_support/entity';

// New (live-UI review 2026-10-14). Entity Selection has region tabs (Western Europe, GCC). GCC is open by default and holds the entities;
// Western Europe has none for this account and says "No business entities for this region."
test('BE-ENT-SELECT-02-SELECTION-REGION-TABS-FILTER-LIST The region tabs in Entity Selection filter the list and an empty region says so', async ({ page }) => {
  await openEntity(page);
  await page.getByText('Change Entity').first().click();
  const dialog = page.locator('mat-dialog-container');
  await expect(dialog.locator('.entity-item').first()).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'GCC' }), 'GCC is the open tab').toHaveClass(/active/);
  const rows = await dialog.locator('.entity-item').count();

  await dialog.getByRole('button', { name: 'Western Europe' }).click();
  await expect(dialog.locator('.entity-item')).toHaveCount(0);
  await expect(dialog).toContainText('No business entities for this region.');

  await dialog.getByRole('button', { name: 'GCC' }).click();
  await expect(dialog.locator('.entity-item')).toHaveCount(rows);
});
