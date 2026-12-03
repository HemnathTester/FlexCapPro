import { test, expect, addButton, addDialog, submitAdd, closeAdd, FIELD, openAdd, dialogText } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-ADD-08-POPUP-REOPENS-EMPTY-AFTER-CLOSING After typing, getting errors and closing the X, the pop-up opens again empty and without messages", async ({ page }) => {
  await openAdd(page);
  await page.locator(FIELD.name).fill('stale text');
  await submitAdd(page).click();
  await page.waitForTimeout(1000);
  await closeAdd(page).click();
  await expect(addDialog(page)).toHaveCount(0);
  await addButton(page).click();
  await expect(page.locator(FIELD.name)).toBeVisible();
  await expect(page.locator(FIELD.name)).toHaveValue('');
  expect(await dialogText(page)).not.toMatch(/required|Invalid/i);
});
