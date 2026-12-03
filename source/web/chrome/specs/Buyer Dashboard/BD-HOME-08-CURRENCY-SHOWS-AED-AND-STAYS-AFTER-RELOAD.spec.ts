import { test, expect, openDashboard, openPayables, section, pick, chartDrawn, recordCalls, payRows, payShowing, payFilter, paySize, parseAmount, BIG } from './_support/dash';

// Page-level gap review 2026-10-22 (no manual case).
test("BD-HOME-08-CURRENCY-SHOWS-AED-AND-STAYS-AFTER-RELOAD The currency selector in the header shows AED and still shows AED after a reload", async ({ page }) => {
  await openDashboard(page);
  await expect(page.getByRole('button', { name: /AED/ }).first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: /AED/ }).first()).toBeVisible({ timeout: 40000 });
});
