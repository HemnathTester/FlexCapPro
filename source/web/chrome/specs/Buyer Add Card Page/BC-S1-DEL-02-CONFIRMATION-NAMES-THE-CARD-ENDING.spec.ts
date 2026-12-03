import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-015. KNOWN DEFECT: The dialog only says "You want to delete the card" (no last four digits), so with several cards the user cannot tell which one is removed.
test("BC-S1-DEL-02-CONFIRMATION-NAMES-THE-CARD-ENDING The delete confirmation names the card by its last four digits (card ending 0008) @known-defect", async ({ page }) => {
  await ensureCard(page);
  const text = await deleteCard(page, 0, false);
  await page.locator('.swal2-cancel').click();
  expect(text, 'the dialog says which card is deleted').toMatch(/ending\s*0008|0008/);
});
