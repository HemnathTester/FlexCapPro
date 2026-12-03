import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-FUNC-005/007/008/009/010, TC-VAL-004/012/014/018.
test("BC-S5-ADD-01-ADD-CARD-END-TO-END-SAVES-AND-LISTS-THE-CARD A Buyer adds the Mastercard test card through Geidea and 3-D Secure (Y), sees \"Card Saved Successfully\", returns to Payment Methods and finds the card saved", async ({ page }) => {
  test.setTimeout(3 * 60 * 1000);
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp);
  await pressSave(hpp);
  expect(await completeThreeDs(page, ACS_Y), 'the 3-D Secure emulator was reached (TC-FUNC-007)').toBe(true);
  const done = hppFrame(page)!;
  await expect(done.getByText('Card Saved Successfully'), 'the confirmation shows (TC-FUNC-008)').toBeVisible({ timeout: 40000 });
  await expect(done.getByText(/redirected automatically to merchant website after 15 sec/i)).toBeVisible();
  await done.getByText('Go to Merchant Website').click();
  await expect.poll(() => Boolean(hppFrame(page)), { timeout: 20000 }).toBe(false);
  await expect(page.getByText('Payment Methods').first()).toBeVisible();
  await expect.poll(async () => { await openCards(page); return savedCount(page); }, { timeout: 60000, intervals: [2000] }).toBe(1);
  const text = await pageText(page);
  expect(text).toContain('MASTERCARD');
  expect(text).toContain(CARD.masked);
  expect(text).toContain('Primary');
});
