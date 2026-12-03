import { test, expect, openDashboard } from '../_support/dash';
// Manual: TC_BDASH_BANNER_03.
test("BD-BAN-03-BANNER-DISAPPEARS-AFTER-VERIFICATION The banner is not shown for a buyer whose payment method is verified", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: the rule that removes the banner is not known. With a card saved (Geidea test card added 2026-10-22, Buyer Add Card Page) the banner is still shown, so \"the banner disappears after verification\" cannot be written as a pass or a fail until the business says what clears it (OQ-BC-4).");
  await openDashboard(page);
  await expect(page.locator('.payment-verification-banner')).toHaveCount(0);
});
