import { test, expect, openAddEntity, addDialog, cardHeader } from './_support/entity';

// New (UI gap review 2026-10-14). Screen-reader and keyboard users depend on it.
test("SE-ADDENT-A11Y-01-POPUP-IS-A-MODAL-DIALOG The Add New Entity pop-up is a modal dialog (role dialog, aria-modal) that closes with Esc and returns the user to the Entity page", async ({ page }) => {
  await openAddEntity(page);
  await expect(addDialog(page)).toHaveAttribute('aria-modal', 'true');
  await page.keyboard.press('Escape');
  await expect(addDialog(page)).toHaveCount(0);
  await expect(cardHeader(page, 0), 'the Entity list is visible again').toBeVisible();
});
