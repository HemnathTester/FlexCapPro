import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-013.
test("BC-S3-FORM-02-CANCEL-DISCARDS-THE-ENTERED-DATA Cancel on the card form closes it without saving a card and returns to Payment Methods", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp);
  await hpp.getByRole('button', { name: /Cancel/ }).click();
  await expect.poll(() => Boolean(hppFrame(page)), { timeout: 20000 }).toBe(false);
  await expect(page.getByText('Payment Methods').first()).toBeVisible();
  await openCards(page);
  expect(await savedCount(page), 'no card was added').toBe(0);
  await expect(page.getByText('No card has been saved.')).toBeVisible();
});
