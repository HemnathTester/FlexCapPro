import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S2-RESP-01-PAGE-FITS-A-PHONE-SCREEN At a phone width Payment Methods shows both panels without a sideways scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await openCards(page);
  const w = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(w.scroll, 'no sideways scroll').toBeLessThanOrEqual(w.client + 1);
  const text = await pageText(page);
  expect(text).toContain('Add New Card');
  expect(text).toContain('Saved Cards');
});
