import { test, expect, openUpload } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-UPL-07-BACK-TO-PAYABLES-RETURNS-TO-THE-GRID Back to Payables on the upload page returns to the Payables grid", async ({ page }) => {
  await openUpload(page);
  await page.getByRole('button', { name: 'Back to Payables' }).click();
  await expect(page).toHaveURL(/payables/, { timeout: 20000 });
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 30000 });
});
