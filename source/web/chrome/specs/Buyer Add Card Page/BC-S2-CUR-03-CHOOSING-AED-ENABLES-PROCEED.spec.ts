import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S2-CUR-03-CHOOSING-AED-ENABLES-PROCEED Choosing AED shows \"Selected: AED\" and enables Proceed to Verification (nothing is pressed)", async ({ page }) => {
  await openCards(page);
  await pickAed(page);
  await expect(page.getByRole('button', { name: /Proceed to Verification/ })).toBeEnabled();
});
