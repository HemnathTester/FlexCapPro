import { test, expect, addButton, openSuppliers, FIELD } from './_support/supplier';
// Manual: extra (page-level gap review 2026-10-21).
test("AS-RESP-01-SUPPLIERS-PAGE-FITS-A-PHONE-SCREEN On a 390 x 844 screen the Suppliers page and the Add Supplier pop-up do not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSuppliers(page);
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(await fits(), 'list').toBe(true);
  await addButton(page).click();
  await expect(page.locator(FIELD.name)).toBeVisible();
  expect(await fits(), 'pop-up').toBe(true);
});
