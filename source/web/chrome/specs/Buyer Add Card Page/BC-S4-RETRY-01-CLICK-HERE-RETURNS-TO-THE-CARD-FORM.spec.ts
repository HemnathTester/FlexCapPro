import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-014.
test("BC-S4-RETRY-01-CLICK-HERE-RETURNS-TO-THE-CARD-FORM The \"click here to go back and retry\" link on the 3-D Secure screen asks for confirmation and, on Yes, returns the user to the card form without saving a card", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp);
  await pressSave(hpp);
  await expect.poll(() => Boolean(acsFrame(page)), { timeout: 40000 }).toBe(true);
  await clickRetryLink(page);
  const yes = await frameWith(page, 'button, a, span, div', /^Yes$/);
  expect(yes, 'the confirmation "This will cancel your payment transaction" has a Yes').toBeTruthy();
  await yes!.click();
  await expect(hppFrame(page)!.getByText('Add your card details'), 'the card form is showing again').toBeVisible({ timeout: 20000 });
  await expect.poll(() => Boolean(acsFrame(page)), { timeout: 20000 }).toBe(false);
  await openCards(page);
  expect(await savedCount(page)).toBe(0);
});
