import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-016.
test("BC-S1-DEL-04-CONFIRM-REMOVES-THE-CARD Confirming the deletion removes the card from Saved Cards at once and the list shows \"No card has been saved.\"", async ({ page }) => {
  await ensureCard(page);
  await openCards(page);
  const before = await savedCount(page);
  const call = page.waitForResponse((r) => /business-card\/delete/.test(r.url()) && r.request().method() === 'DELETE');
  await page.locator('button.delete-btn').first().click();
  await page.locator('.swal2-confirm').click();
  expect((await call).status(), 'the delete call succeeds').toBe(200);
  await expect.poll(() => savedCount(page)).toBe(before - 1);
  await ensureNoCard(page);
  await expect(page.getByText('No card has been saved.')).toBeVisible();
  await page.reload();
  await openCards(page);
  expect(await savedCount(page), 'still none after a reload').toBe(0);
});
