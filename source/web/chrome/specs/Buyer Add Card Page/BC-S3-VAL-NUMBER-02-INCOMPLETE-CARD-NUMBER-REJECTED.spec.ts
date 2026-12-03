import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: TC-VAL-003.
test("BC-S3-VAL-NUMBER-02-INCOMPLETE-CARD-NUMBER-REJECTED An incomplete Card number (5123 4500) shows \"Your card number is incomplete\" and is not submitted", async ({ page }) => {
  await ensureNoCard(page);
  const hpp = await openCardForm(page);
  await fillCardForm(hpp, { number: '51234500' });
  await hpp.locator('input[name=owner]').press('Tab').catch(() => undefined);
  await page.waitForTimeout(1200);
  if (!(await saveBlocked(hpp))) await pressSave(hpp);
  test.info().annotations.push({ type: 'observed', description: 'Save card blocked: ' + (await saveBlocked(hpp)) });
  await page.waitForTimeout(6000);
  expect(acsFrame(page), '3-D Secure must not start').toBeUndefined();
  await expect(hpp.getByText('Add your card details'), 'the form is still showing').toBeVisible();
  const msg = (await hpp.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: msg });
  expect(msg).toContain('Your card number is incomplete');
  await hpp.getByRole('button', { name: /Cancel/ }).click();
});
