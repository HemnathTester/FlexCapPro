import { test, expect, mockBusinesses, cards, addDialog } from './_support/entity';

// Manual: TC_ENT_EMPTY_01. No account with zero entities exists on UAT (entities cannot be deleted), so the entity list request is answered locally with an empty list.
// LIVE (2026-10-14): the page shows the building icon and "No Entities found"; the summary tiles are hidden; the top "Add Entity" button is the call to action.
test('SE-ENT-EMPTY-01-NO-ENTITIES-EMPTY-STATE An account with no entities shows "No Entities found" with an Add Entity call to action', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await mockBusinesses(page, []);
  await page.goto('/entity');
  await expect(page.getByText('No Entities found')).toBeVisible({ timeout: 20000 });
  await expect(cards(page)).toHaveCount(0);
  const add = page.locator('button', { hasText: 'Add Entity' }).first();
  await expect(add, 'the Add Entity call to action is there').toBeVisible();
  await add.click();
  await expect(addDialog(page), 'and it opens the Add New Entity pop-up').toBeVisible();
  expect(pageErrors, 'no uncaught page error').toEqual([]);
});
