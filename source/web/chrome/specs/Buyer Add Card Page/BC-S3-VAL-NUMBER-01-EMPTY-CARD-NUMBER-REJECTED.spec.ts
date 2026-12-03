import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-VAL-002. KNOWN DEFECT: Clicking Save card with an empty Card number does nothing visible: no message tells the user what is missing.
test("BC-S3-VAL-NUMBER-01-EMPTY-CARD-NUMBER-REJECTED An empty Card number is not submitted: no 3-D Secure and the form stays @known-defect", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp, { number: '' });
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
  expect(extra, 'a message tells the user what is missing').not.toBe('');
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
