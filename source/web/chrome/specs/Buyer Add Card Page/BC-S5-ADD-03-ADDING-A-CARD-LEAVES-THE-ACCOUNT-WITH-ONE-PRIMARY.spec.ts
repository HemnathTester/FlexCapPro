import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-011.
test("BC-S5-ADD-03-ADDING-A-CARD-LEAVES-THE-ACCOUNT-WITH-ONE-PRIMARY With one saved card, exactly one card carries the Primary badge", async ({ page }) => {
  await ensureCard(page);
  await keepOneCard(page);
  await openCards(page);
  const text = await pageText(page);
  expect(text.match(/Primary/g) ?? [], 'one Primary badge').toHaveLength(1);
});
