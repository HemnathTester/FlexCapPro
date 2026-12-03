import { test, expect, addDialog, addSubmit } from './_support/entity';

// New (live-UI review 2026-10-14). The left-menu item "Add Entity" is the link /entity#addEntity; opening that address directly opens the Add New Entity pop-up over the Entity page.
test('SE-ADDENT-OPEN-02-DIRECT-LINK-OPENS-POPUP Opening the /entity#addEntity address directly shows the Add New Entity pop-up over the Entity page', async ({ page }) => {
  await page.goto('/entity#addEntity');
  await expect(addDialog(page)).toBeVisible({ timeout: 20000 });
  await expect(addDialog(page)).toContainText('Add New Entity');
  await expect(addSubmit(page), 'empty form cannot be submitted').toBeDisabled();
  await expect(page, 'the Entity page is behind the pop-up').toHaveURL(/\/entity/);
});
