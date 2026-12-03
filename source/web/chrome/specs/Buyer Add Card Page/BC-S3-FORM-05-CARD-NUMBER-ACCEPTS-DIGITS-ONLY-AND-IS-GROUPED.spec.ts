import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S3-FORM-05-CARD-NUMBER-ACCEPTS-DIGITS-ONLY-AND-IS-GROUPED Letters typed into Card number are ignored and the digits are shown in groups of four", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  const box = hpp.locator('input[name=number]');
  await box.pressSequentially('ab5123-4500x0000 0008', { delay: 25 });
  expect((await box.inputValue()).replace(/\s/g, ''), 'only the digits stay').toBe('5123450000000008');
  expect(await box.inputValue(), 'grouped in fours').toBe('5123 4500 0000 0008');
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
