import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S3-FORM-06-EXPIRY-IS-FORMATTED-MM-SLASH-YY-AND-CVV-IS-THREE-DIGITS Expiry is shown as MM/YY while typing and CVV keeps at most four digits (letters ignored)", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await hpp.locator('input[name=expiry]').pressSequentially('0139', { delay: 25 });
  expect(await hpp.locator('input[name=expiry]').inputValue()).toBe('01/39');
  await hpp.locator('input[name=cvv]').pressSequentially('a12345', { delay: 25 });
  expect(await hpp.locator('input[name=cvv]').inputValue(), 'digits only, four at most (Amex)').toBe('1234');
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
