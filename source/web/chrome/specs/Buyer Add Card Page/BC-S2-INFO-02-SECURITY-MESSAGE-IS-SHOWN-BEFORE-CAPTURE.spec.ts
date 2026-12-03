import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-002.
test("BC-S2-INFO-02-SECURITY-MESSAGE-IS-SHOWN-BEFORE-CAPTURE The message \"Your payment information is securely stored and encrypted. We do not store your CVV code.\" is shown on the page", async ({ page }) => {
  await openCards(page);
  expect(await pageText(page)).toContain('Your payment information is securely stored and encrypted. We do not store your CVV code.');
});
