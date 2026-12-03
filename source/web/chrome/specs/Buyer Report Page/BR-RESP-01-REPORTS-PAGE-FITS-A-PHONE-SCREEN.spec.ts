import { test, expect, openSaved } from './_support/report';

// Manual: extra (live-UI review).
test("BR-RESP-01-REPORTS-PAGE-FITS-A-PHONE-SCREEN On a phone-sized screen the Saved Reports tab has no sideways scroll and its panels can be reached", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSaved(page);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, 'no sideways scrolling').toBeLessThanOrEqual(1);
  await expect(page.locator('.report-header-controls').first()).toBeVisible();
});
