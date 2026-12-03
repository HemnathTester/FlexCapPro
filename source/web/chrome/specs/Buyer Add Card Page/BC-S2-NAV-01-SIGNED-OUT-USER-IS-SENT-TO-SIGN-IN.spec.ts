import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S2-NAV-01-SIGNED-OUT-USER-IS-SENT-TO-SIGN-IN Opening the Payment Methods address without being signed in sends the user to the sign-in page and shows no card data", async ({ page }) => {
  const context = await page.context().browser()!.newContext({ baseURL: process.env.BASE_URL });
  const anon = await context.newPage();
  await anon.goto(CARD_ROUTE);
  await expect(anon).toHaveURL(/signin|login/, { timeout: 30000 });
  expect(await anon.locator('body').innerText()).not.toContain('Saved Cards');
  await context.close();
});
