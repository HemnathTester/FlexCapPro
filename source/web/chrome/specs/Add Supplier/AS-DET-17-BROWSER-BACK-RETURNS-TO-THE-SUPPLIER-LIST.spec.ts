import { test, expect, BIG, rowsOf, openDetail } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-DET-17-BROWSER-BACK-RETURNS-TO-THE-SUPPLIER-LIST The browser Back button from the supplier detail returns to the supplier list", async ({ page }) => {
  await openDetail(page, BIG);
  await page.goBack();
  await expect(page).toHaveURL(/freightForwarders\/clients/, { timeout: 20000 });
  await expect(rowsOf(page).first()).toBeVisible({ timeout: 30000 });
});
