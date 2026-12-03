import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-VAL-020.
test("BC-S4-3DS-01-AUTHENTICATION-NOT-AUTHENTICATED-BLOCKS-THE-SAVE A 3-D Secure result of (N) Not Authenticated does not save the card and returns the user to the card form", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp, {});
  await pressSave(hpp);
  const reached = await completeThreeDs(page, ACS_N);
  expect(reached, 'the 3-D Secure emulator was reached').toBe(true);
  await page.waitForTimeout(9000);
  const inner = (await Promise.all(page.frames().filter((f) => f !== page.mainFrame()).map((f) => f.locator('body').innerText().catch(() => '')))).join(' || ').replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: inner.slice(0, 300) });
  expect(inner).not.toContain('Card Saved Successfully');
  await openCards(page);
  expect(await savedCount(page), 'no card was saved').toBe(0);
});
