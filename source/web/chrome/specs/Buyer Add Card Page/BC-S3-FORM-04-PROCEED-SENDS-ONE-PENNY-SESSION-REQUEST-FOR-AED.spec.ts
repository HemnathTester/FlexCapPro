import { test, expect, openCards, ensureCard, ensureNoCard, keepOneCard, deleteCard, savedCount, openCardForm, fillCardForm, saveCardButton, completeThreeDs, pickAed, hppFrame, acsFrame, pageText, saveBlocked, pressSave, frameWith, clickRetryLink, CARD_ROUTE, CARD, ACS_N, ACS_U, ACS_Y } from './_support/card';

// Manual: extra.
test("BC-S3-FORM-04-PROCEED-SENDS-ONE-PENNY-SESSION-REQUEST-FOR-AED Proceed to Verification sends one penny-transaction session request for 1 AED and the Buyer business, and opens a single card form", async ({ page }) => {
  await ensureNoCard(page);
  const calls: string[] = [];
  page.on('request', (r) => { if (/geIdea\/token\/session\/generate/.test(r.url())) calls.push(r.postData() ?? ''); });
  await pickAed(page);
  await page.getByRole('button', { name: /Proceed to Verification/ }).dblclick();
  await expect.poll(() => Boolean(hppFrame(page)), { timeout: 40000 }).toBe(true);
  await page.waitForTimeout(3000);
  expect(calls, 'one request even after a double click').toHaveLength(1);
  const body = JSON.parse(calls[0]);
  expect(body.amount).toBe(1);
  expect(body.currency).toBe('AED');
  expect(page.frames().filter((f) => /payments\.geidea\./.test(f.url())), 'one card form').toHaveLength(1);
  await hppFrame(page)!.getByRole('button', { name: /Cancel/ }).click();
});
