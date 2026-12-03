import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra. KNOWN DEFECT: When the saved-cards request fails the page says "No card has been saved." instead of an error, so a failure looks like an account with no cards.
test("BC-S2-API-01-FAILED-CARD-LIST-SHOWS-AN-ERROR-NOT-EMPTY-STATE When the saved-cards list cannot be loaded the page shows an error, not \"No card has been saved.\" (answered locally with a server error) @known-defect", async ({ page }) => {
  await page.route(/business-card\/getBusinessCardsByBusinessId/, (route) => route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ code: 500, status: 'ERROR', message: 'Internal error' }) }));
  await page.goto(CARD_ROUTE);
  await expect(page.getByText('Payment Methods').first()).toBeVisible({ timeout: 30000 });
  await page.waitForTimeout(3000);
  expect(await pageText(page), 'a failure must not look like an account with no cards').not.toContain('No card has been saved.');
});
