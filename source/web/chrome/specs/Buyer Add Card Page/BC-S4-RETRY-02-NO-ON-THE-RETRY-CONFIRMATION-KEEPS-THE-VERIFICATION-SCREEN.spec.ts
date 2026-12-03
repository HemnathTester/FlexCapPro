import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S4-RETRY-02-NO-ON-THE-RETRY-CONFIRMATION-KEEPS-THE-VERIFICATION-SCREEN Answering No to \"This will cancel your payment transaction...\" keeps the 3-D Secure screen so the Buyer can still complete it", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp);
  await pressSave(hpp);
  await expect.poll(() => Boolean(acsFrame(page)), { timeout: 40000 }).toBe(true);
  await clickRetryLink(page);
  const no = await frameWith(page, 'button, a, span, div', /^No$/);
  expect(no, 'the confirmation has a No').toBeTruthy();
  await no!.click();
  await page.waitForTimeout(1500);
  expect(acsFrame(page), 'the 3-D Secure screen is still there').toBeTruthy();
  await completeThreeDs(page, ACS_N);
  await page.waitForTimeout(6000);
  await openCards(page);
  expect(await savedCount(page)).toBe(0);
});
