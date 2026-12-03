import { test, expect, openPayables, openBeyond, payRows, payShowing, payFilter, parseAmount, findRow, openRowMenu, menuItem, paymentDialog, amountDialog, makePaymentFlow, PAYABLES, UPLOAD, BEYOND, clearAuthCache } from './_support/payable';

// Manual: extra (gap review 2026-10-31). Read only.
test("BP-S23-RESP-01-ON-A-TABLET-768-PX-WIDE-THE-PAGE-DOES-NOT-SCROLL-SIDEWAYS-THE-TILES-SEAR On a tablet (768 px wide) the page does not scroll sideways, the tiles, search box and grid are reachable and the side menu is collapsed or has a menu button", async ({ page }) => {
  test.setTimeout(5 * 60 * 1000);
  await page.setViewportSize({ width: 768, height: 1024 });
  await openPayables(page);
  const over = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  expect(over.sw, 'page width ' + over.sw + ' vs window ' + over.iw).toBeLessThanOrEqual(over.iw + 1);
  await expect(page.locator('.custom-metric-card').first()).toBeVisible();
  await expect(page.getByPlaceholder('Type here the filter value')).toBeVisible();
  const row = page.locator('table tbody tr').first();
  await expect(row).toBeVisible();
  const menuBtn = page.locator('button.d-md-none, img[alt="Toggle Sidebar"]').first();
  const barW = await page.locator('aside, .sidebar').first().evaluate((e) => e.getBoundingClientRect().width).catch(() => 0);
  test.info().annotations.push({ type: 'observed', description: 'side menu width ' + barW + ', menu button visible ' + (await menuBtn.isVisible().catch(() => false)) });
  expect(barW < 260 || (await menuBtn.isVisible().catch(() => false))).toBe(true);
});
