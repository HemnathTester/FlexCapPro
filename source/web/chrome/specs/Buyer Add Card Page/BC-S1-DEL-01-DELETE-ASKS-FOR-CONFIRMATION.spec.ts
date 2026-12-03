import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-015.
test("BC-S1-DEL-01-DELETE-ASKS-FOR-CONFIRMATION Pressing the delete icon of a saved card asks \"Are you sure? You want to delete the card\" with Yes, do it! and Cancel", async ({ page }) => {
  await ensureCard(page);
  const text = await deleteCard(page, 0, false);
  expect(text).toMatch(/Are you sure/i);
  expect(text).toMatch(/delete the card/i);
  await expect(page.locator('.swal2-confirm')).toHaveText(/Yes, do it!/);
  await expect(page.locator('.swal2-cancel')).toHaveText(/Cancel/);
  await page.locator('.swal2-cancel').click();
});
