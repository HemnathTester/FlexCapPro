import { test, expect, openSuppliers } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-HDR-01-CURRENCY-MENU-OFFERS-AED-ONLY The currency button on the Suppliers page lists AED as the only currency", async ({ page }) => {
  await openSuppliers(page);
  await page.locator('button', { hasText: 'AED' }).first().click();
  await page.waitForTimeout(800);
  const items = (await page.locator('.dropdown-menu:visible li, .dropdown-menu:visible a, .dropdown-menu:visible button').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  expect(items.length).toBeGreaterThan(0);
  for (const i of items) expect(i).toContain('AED');
});
