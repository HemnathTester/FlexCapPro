import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra (end to end).
test("BC-S2-E2E-01-DASHBOARD-BANNER-LEADS-TO-PAYMENT-METHODS From the Dashboard banner \"To enable bulk payments, a penny transaction is required...\" the Buyer presses VIEW CARD DETAILS and lands on Payment Methods", async ({ page }) => {
  await openCards(page);
  await page.goto('/freightForwarders/dashboard');
  await expect(page.getByText('VIEW CARD DETAILS')).toBeVisible({ timeout: 40000 });
  await expect(page.getByText(/To enable bulk payments, a penny transaction is required/)).toBeVisible();
  await page.getByText('VIEW CARD DETAILS').click();
  await expect(page).toHaveURL(/freightForwarders\/transaction/);
  await expect(page.getByText('Payment Methods').first()).toBeVisible();
});
