import { test, expect, openEntity, readStats } from './_support/entity';

// New (live-UI review 2026-10-14). "Change Entity" (bottom of the left menu) opens "Entity Selection": every entity with its role badge (SUPPLIER / BPSP SUPPLIER)
// and an Approved / Not Approved pill. It also lists entities still in onboarding, so it can have more rows than the Entity page.
test('SE-ENT-SELECT-01-ENTITY-SELECTION-LISTS-ENTITIES-WITH-STATUS The Entity Selection pop-up lists each entity with its role and approval status, and the Approved count matches the Approved tile', async ({ page }) => {
  await openEntity(page);
  const stats = await readStats(page);
  await page.getByText('Change Entity').first().click();
  const dialog = page.locator('mat-dialog-container');
  await expect(dialog).toContainText('Entity Selection');
  const items = dialog.locator('.entity-item');
  await expect(items.first()).toBeVisible();
  const count = await items.count();
  expect(count, 'at least as many rows as the Entity page has cards').toBeGreaterThanOrEqual(stats.total);
  let approved = 0;
  for (let i = 0; i < count; i++) {
    const text = (await items.nth(i).innerText()).replace(/\s+/g, ' ');
    expect(text, `row ${i + 1} has a role badge`).toMatch(/SUPPLIER|BUYER/);
    expect(text, `row ${i + 1} has a status`).toMatch(/Approved|Not Approved/);
    if (/\bApproved\b/.test(text) && !/Not Approved/.test(text)) approved++;
  }
  expect(approved, 'Approved rows = Approved tile').toBe(stats.approved);
  await expect(dialog.getByRole('button', { name: 'Add New Entity' })).toBeVisible();
});
