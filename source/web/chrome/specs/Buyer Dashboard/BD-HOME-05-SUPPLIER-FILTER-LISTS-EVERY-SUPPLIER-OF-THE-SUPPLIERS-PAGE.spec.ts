import { test, expect, openDashboard, optionsOf } from './_support/dash';
// Manual: extra (live-UI review 2026-10-21).
test("BD-HOME-05-SUPPLIER-FILTER-LISTS-EVERY-SUPPLIER-OF-THE-SUPPLIERS-PAGE The supplier filter of the charts lists the same suppliers as the Suppliers page", async ({ page }) => {
  await openDashboard(page);
  const items = (await optionsOf(page, 'rejectOrWithdrawnStake', 'ALL SUPPLIERS')).filter((i) => i !== 'ALL SUPPLIERS').sort();
  await page.goto('/freightForwarders/clients');
  await expect(page.locator('tr.supplier-row').first()).toBeVisible({ timeout: 30000 });
  const names = (await page.locator('tr.supplier-row .supplier-cell').allInnerTexts()).map((s) => s.trim()).sort();
  expect(items).toEqual(names);
});
