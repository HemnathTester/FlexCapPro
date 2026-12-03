import { test, expect, openDashboard } from './_support/dash';
// Manual: TC_BDASH_BANNER_01.
test("BD-BAN-01-VERIFICATION-BANNER-SHOWS-FOR-AN-UNVERIFIED-BUYER The payment-method verification banner is shown with its text and the add-a-card action", async ({ page }) => {
  await openDashboard(page);
  const banner = page.locator('.payment-verification-banner');
  await expect(banner).toBeVisible();
  const t = (await banner.innerText()).replace(/\s+/g, ' ');
  for (const s of ['penny transaction', '1 AED', 'Click to add a card & complete setup', 'refunded automatically within 24 hours', 'VIEW CARD DETAILS']) expect(t, s).toContain(s);
});
