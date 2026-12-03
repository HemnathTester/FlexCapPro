import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-005.
test("BC-S3-FORM-01-PROCEED-OPENS-THE-GEIDEA-CARD-FORM Proceed to Verification opens the Geidea \"Add your card details\" form with Card number, Expiry date, CVV, Name on card, Save card and Cancel", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await expect(hpp.getByText('Add your card details')).toBeVisible();
  for (const n of ['number', 'expiry', 'cvv', 'owner']) await expect(hpp.locator('input[name=' + n + ']'), n).toBeVisible();
  await expect(saveCardButton(hpp)).toBeVisible();
  await expect(hpp.getByRole('button', { name: /Cancel/ })).toBeVisible();
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
