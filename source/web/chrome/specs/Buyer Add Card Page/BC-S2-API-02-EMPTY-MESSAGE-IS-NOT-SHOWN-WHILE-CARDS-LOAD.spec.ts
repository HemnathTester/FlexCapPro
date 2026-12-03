import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra. KNOWN DEFECT: While the saved cards are still loading the page says "No card has been saved." (it shows for a moment even when a card exists).
test("BC-S2-API-02-EMPTY-MESSAGE-IS-NOT-SHOWN-WHILE-CARDS-LOAD While the saved cards are still loading the page does not say \"No card has been saved.\" (the answer is delayed locally) @known-defect", async ({ page }) => {
  await page.route(/business-card\/getBusinessCardsByBusinessId/, async (route) => { await new Promise((r) => setTimeout(r, 6000)); await route.continue(); });
  await page.goto(CARD_ROUTE);
  await expect(page.getByText('Payment Methods').first()).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(2500);
  expect(await pageText(page), 'a card that exists must not be reported as missing while loading').not.toContain('No card has been saved.');
});
