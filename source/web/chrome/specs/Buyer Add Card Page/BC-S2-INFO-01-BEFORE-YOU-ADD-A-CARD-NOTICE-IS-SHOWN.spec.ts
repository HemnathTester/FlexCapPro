import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-001.
test("BC-S2-INFO-01-BEFORE-YOU-ADD-A-CARD-NOTICE-IS-SHOWN The \"Before you add a card\" notice explains the penny transaction, the rounding disclaimer and the foreign-currency option", async ({ page }) => {
  await ensureNoCard(page);
  const text = await pageText(page);
  expect(text).toContain('Before you add a card');
  expect(text).toMatch(/penny transaction for each card by clicking "Add New Card"/);
  expect(text).toMatch(/Penny transactions may be subject to rounding or adjustments/);
  expect(text).toMatch(/By proceeding, you acknowledge potential rounding adjustments/);
  expect(text).toMatch(/Paying foreign currency invoices\?/);
});
