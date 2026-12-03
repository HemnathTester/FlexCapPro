import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-VAL-018.
test("BC-S3-VAL-NAME-03-VALID-NAME-IS-ACCEPTED A valid alphabetic Name on card (\"Test card\") shows no validation message while typing", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp);
  await hpp.locator('input[name=owner]').press('Tab').catch(() => undefined);
  await page.waitForTimeout(800);
  const msg = (await hpp.locator('body').innerText()).replace(/\s+/g, ' ');
  expect(msg).not.toMatch(/Please enter name on card|incomplete|invalid/i);
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
