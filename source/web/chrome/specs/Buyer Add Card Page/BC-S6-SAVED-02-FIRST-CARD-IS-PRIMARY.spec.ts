import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-011.
test("BC-S6-SAVED-02-FIRST-CARD-IS-PRIMARY The first saved card for the entity and currency carries the Primary badge", async ({ page }) => {
  await ensureCard(page);
  await openCards(page);
  expect(await pageText(page)).toContain('Primary');
});
