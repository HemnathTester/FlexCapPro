import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S6-A11Y-01-DELETE-ICON-HAS-A-NAME-AND-THE-DIALOG-IS-KEYBOARD-REACHABLE The delete icon has the name \"Delete Card\" and the confirmation closes with Esc leaving the card", async ({ page }) => {
  await ensureCard(page);
  await openCards(page);
  const before = await savedCount(page);
  await expect(page.locator('button.delete-btn').first()).toHaveAttribute('title', 'Delete Card');
  await page.locator('button.delete-btn').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.swal2-popup')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.swal2-popup')).toHaveCount(0);
  expect(await savedCount(page)).toBe(before);
});
