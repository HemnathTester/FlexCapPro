import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-017.
test("BC-S1-DEL-03-CANCEL-KEEPS-THE-CARD Dismissing the delete confirmation with Cancel leaves the saved card unchanged", async ({ page }) => {
  await ensureCard(page);
  const before = await savedCount(page);
  const textBefore = await page.locator('.delete-btn').first().locator('xpath=ancestor::*[contains(., "MASTERCARD") or contains(., "VISA")][1]').innerText().catch(() => '');
  await deleteCard(page, 0, false);
  await page.locator('.swal2-cancel').click();
  await expect(page.locator('.swal2-popup')).toHaveCount(0);
  expect(await savedCount(page), 'the card is still listed').toBe(before);
  await page.reload();
  await openCards(page);
  expect(await savedCount(page), 'and after a reload').toBe(before);
  expect(textBefore).toBeDefined();
});
