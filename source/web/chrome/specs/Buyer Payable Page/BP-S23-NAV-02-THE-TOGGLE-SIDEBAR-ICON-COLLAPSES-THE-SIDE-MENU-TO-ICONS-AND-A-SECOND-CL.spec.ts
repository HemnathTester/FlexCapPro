import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-NAV-02-THE-TOGGLE-SIDEBAR-ICON-COLLAPSES-THE-SIDE-MENU-TO-ICONS-AND-A-SECOND-CL The Toggle Sidebar icon collapses the side menu to icons and a second click opens it again, and the page stays usable in both states", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await openPayables(page);
  const bar = page.locator('aside, .sidebar').first();
  const w0 = await bar.evaluate((e) => e.getBoundingClientRect().width);
  await page.locator('img[alt="Toggle Sidebar"]').click();
  await page.waitForTimeout(800);
  const w1 = await bar.evaluate((e) => e.getBoundingClientRect().width);
  expect(w1, 'collapsed').toBeLessThan(w0);
  await expect(page.locator('table tbody tr').first()).toBeVisible();
  await page.locator('img[alt="Toggle Sidebar"]').click();
  await page.waitForTimeout(800);
  expect(await bar.evaluate((e) => e.getBoundingClientRect().width), 'open again').toBe(w0);
});
