import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-010.
test("BC-S6-SAVED-01-SAVED-CARD-SHOWS-BRAND-MASKED-NUMBER-BANK-AND-CURRENCY The saved card shows its brand (MASTERCARD), masked number 512345******0008, issuing bank and the currency AED - UNITED ARAB EMIRATES DIRHAM", async ({ page }) => {
  await ensureCard(page);
  await openCards(page);
  const text = (await pageText(page)).replace(/\s+/g, ' ');
  expect(text).toContain('MASTERCARD');
  expect(text).toContain(CARD.masked);
  expect(text).toContain(CARD.bank);
  expect(text).toContain('AED - UNITED ARAB EMIRATES DIRHAM');
});
