import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S3-VAL-EXPIRY-02-PAST-EXPIRY-DATE-REJECTED An expiry date in the past (01/20) is refused with a message and 3-D Secure does not start", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp, { expiry: '0120' });
  await hpp.locator('input[name=owner]').press('Tab').catch(() => undefined);
  await page.waitForTimeout(1200);
  if (!(await saveBlocked(hpp))) await pressSave(hpp);
  test.info().annotations.push({ type: 'observed', description: 'Save card blocked: ' + (await saveBlocked(hpp)) });
  await page.waitForTimeout(6000);
  expect(acsFrame(page), '3-D Secure must not start').toBeUndefined();
  await expect(hpp.getByText('Add your card details'), 'the form is still showing').toBeVisible();
  const msg = (await hpp.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: msg });
  const extra = msg.replace('Add your card details Card number Expiry date CVV Name on card Save card Cancel', '').trim();
  expect(extra, 'a message says the card has expired').not.toBe('');
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
