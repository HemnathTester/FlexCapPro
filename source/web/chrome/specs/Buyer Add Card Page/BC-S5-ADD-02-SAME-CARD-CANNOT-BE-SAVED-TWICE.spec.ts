import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra. KNOWN DEFECT: The same card (same number, same currency) is saved again and listed again; every copy is marked Primary. Cleaned up by the script itself.
test("BC-S5-ADD-02-SAME-CARD-CANNOT-BE-SAVED-TWICE Saving the same card a second time is refused or replaces the first one, so only one copy is listed @known-defect", async ({ page }) => {
  test.setTimeout(3 * 60 * 1000);
  await ensureCard(page);
  await keepOneCard(page);
  try {
    const hpp = await openCardForm(page);
    await fillCardForm(hpp);
    await pressSave(hpp);
    await completeThreeDs(page, ACS_Y);
    await page.waitForTimeout(12000);
    await openCards(page);
    expect(await savedCount(page), 'one copy of the same card is listed').toBe(1);
  } finally {
    await keepOneCard(page);
  }
});
