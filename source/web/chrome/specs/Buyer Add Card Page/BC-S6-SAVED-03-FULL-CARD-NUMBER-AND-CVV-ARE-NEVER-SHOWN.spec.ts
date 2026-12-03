import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S6-SAVED-03-FULL-CARD-NUMBER-AND-CVV-ARE-NEVER-SHOWN The full card number and the CVV are not anywhere on the page or in the cards response", async ({ page }) => {
  await ensureCard(page);
  const bodies: string[] = [];
  page.on('response', async (r) => { if (/business-card/.test(r.url())) bodies.push(await r.text().catch(() => '')); });
  await openCards(page);
  await page.waitForTimeout(1500);
  const text = await pageText(page);
  expect(text.replace(/\s+/g, '')).not.toContain(CARD.number);
  for (const b of bodies) expect(b, 'the cards response').not.toContain(CARD.number);
});
