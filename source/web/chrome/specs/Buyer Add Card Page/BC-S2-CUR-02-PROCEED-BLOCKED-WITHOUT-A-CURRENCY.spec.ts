import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-VAL-001.
test("BC-S2-CUR-02-PROCEED-BLOCKED-WITHOUT-A-CURRENCY Proceed to Verification stays disabled and \"Selected: None\" is shown until a currency is chosen", async ({ page }) => {
  await openCards(page);
  await expect(page.getByText('Selected:').locator('xpath=..')).toContainText('None');
  await expect(page.getByRole('button', { name: /Proceed to Verification/ })).toBeDisabled();
  expect(hppFrame(page), 'no card form opened').toBeUndefined();
});
