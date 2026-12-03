import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-VAL-017. KNOWN DEFECT: Clicking Save card with an empty Name on card does nothing visible, or the message appears only after leaving the field.
test("BC-S3-VAL-NAME-01-EMPTY-NAME-REJECTED An empty Name on card is not submitted: no 3-D Secure and the form stays @known-defect", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp, { name: '' });
  await hpp.locator('input[name=owner]').press('Tab').catch(() => undefined);
  await page.waitForTimeout(1200);
  if (!(await saveBlocked(hpp))) await pressSave(hpp);
  test.info().annotations.push({ type: 'observed', description: 'Save card blocked: ' + (await saveBlocked(hpp)) });
  await page.waitForTimeout(6000);
  expect(acsFrame(page), '3-D Secure must not start').toBeUndefined();
  await expect(hpp.getByText('Add your card details'), 'the form is still showing').toBeVisible();
  const msg = (await hpp.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: msg });
  expect(msg, 'a message says the name is required').toMatch(/please enter name on card/i);
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
