import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-VAL-008. KNOWN DEFECT: After a declined card the form simply shows again with no message that the card was declined.
test("BC-S4-DECLINE-01-DECLINED-TEST-EXPIRY-IS-NOT-SAVED The declined test expiry (05/39) does not save the card and the user is told it failed @known-defect", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp, { expiry: '0539' });
  await pressSave(hpp);
  const reached = await completeThreeDs(page);
  expect(reached, 'the 3-D Secure emulator was reached').toBe(true);
  await page.waitForTimeout(9000);
  const inner = (await Promise.all(page.frames().filter((f) => f !== page.mainFrame()).map((f) => f.locator('body').innerText().catch(() => '')))).join(' || ').replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: inner.slice(0, 300) });
  expect(inner, 'the user is told why the card was not saved').toMatch(/declin|failed|unable|try again|contact your bank/i);
  await openCards(page);
  expect(await savedCount(page), 'no card was saved').toBe(0);
});
