import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S6-DELETE-01-FAILED-DELETE-KEEPS-THE-CARD-AND-SAYS-SO When the server refuses the delete the card stays listed and the Buyer is told (the delete answer is replaced locally with an error, nothing is deleted)", async ({ page }) => {
  await ensureCard(page);
  await openCards(page);
  const before = await savedCount(page);
  await page.route(/business-card\/delete/, (route) => route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'ERROR', message: 'Delete failed' }) }));
  await page.locator('button.delete-btn').first().click();
  await page.locator('.swal2-confirm').click();
  await page.waitForTimeout(3000);
  expect(await savedCount(page), 'the card is still there').toBe(before);
  expect(await page.locator('.swal2-popup, .toast, .alert, [role=alert]').allInnerTexts().then((t) => t.join(' ')), 'the Buyer is told the delete failed').toMatch(/fail|error|unable|try again|wrong/i);
});
