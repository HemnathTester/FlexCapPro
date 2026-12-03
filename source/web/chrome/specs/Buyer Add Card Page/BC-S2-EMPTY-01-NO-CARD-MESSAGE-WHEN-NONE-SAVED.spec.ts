import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-004.
test("BC-S2-EMPTY-01-NO-CARD-MESSAGE-WHEN-NONE-SAVED With no saved card the Saved Cards panel shows \"No card has been saved.\"", async ({ page }) => {
  await ensureNoCard(page);
  await expect(page.getByText('No card has been saved.')).toBeVisible();
  expect(await savedCount(page)).toBe(0);
});
