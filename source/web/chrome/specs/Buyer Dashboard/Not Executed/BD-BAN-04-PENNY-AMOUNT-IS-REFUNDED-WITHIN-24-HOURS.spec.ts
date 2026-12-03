import { test, expect, openDashboard } from '../_support/dash';
// Manual: TC_BDASH_BANNER_04.
test("BD-BAN-04-PENNY-AMOUNT-IS-REFUNDED-WITHIN-24-HOURS The penny transaction amount is refunded within 24 hours as the banner says", async ({ page }) => {
  test.fixme(true, "NOT EXECUTED: needs a real card and 24 hours of waiting on the account’s transaction history; cannot be automated safely.");
  // needs a real card, a real penny transaction and 24 hours of waiting
  await openDashboard(page);
});
