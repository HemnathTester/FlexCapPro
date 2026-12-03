import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra (manual TC_PAY_044 asks for the same on the payment form). KNOWN DEFECT: The CVV box is a plain tel input with no masking: the digits are shown in clear while typed (live 2026-10-23); the same Geidea form is used by the payment page (KI-BP-008).
test("BC-S3-FORM-07-CVV-IS-HIDDEN-WHILE-IT-IS-TYPED The CVV box hides what is typed (the digits are not shown in clear) @known-defect", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await hpp.locator('input[name=cvv]').pressSequentially('123', { delay: 25 });
  const hidden = await hpp.locator('input[name=cvv]').evaluate((e) => (e as HTMLInputElement).type === 'password' || (getComputedStyle(e).getPropertyValue('-webkit-text-security') || 'none') !== 'none');
  expect(hidden, 'what is typed in the CVV box is hidden').toBe(true);
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
