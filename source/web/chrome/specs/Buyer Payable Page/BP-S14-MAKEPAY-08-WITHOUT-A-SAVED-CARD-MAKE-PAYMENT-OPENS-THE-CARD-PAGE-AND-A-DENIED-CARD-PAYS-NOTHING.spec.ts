import { test, expect, amountDialog, findRow, openRowMenu, menuItem, paymentDialog, mpNum, MP_PREFIX, invoiceState, hppOf, fillPayForm, payButton, pressPay, acsAnswer, acsOf, ACS_NOT_AUTH, PAY_TEST_CARD } from './_support/payable';

// Manual: extra (Make Payment when the Buyer has no saved card). Needs BP_MP_PREFIX and BP_NOCARD=yes: the saved card of the Buyer is deleted first and must be saved again afterwards with BC-S5-ADD-01 (owner approved 2026-10-26). Spare invoice MPE.
test("BP-S14-MAKEPAY-08-WITHOUT-A-SAVED-CARD-MAKE-PAYMENT-OPENS-THE-CARD-PAGE-AND-A-DENIED-CARD-PAYS-NOTHING Without a saved card Make Payment > Proceed > Pay full amount opens the card payment page of that invoice in a new tab; a card refused at 3-D Secure pays nothing and the invoice stays Pending", async ({ page }) => {
  test.skip(!MP_PREFIX || process.env.BP_NOCARD !== 'yes', 'BP_MP_PREFIX and BP_NOCARD=yes are not set: this script deletes the saved card of the Buyer');
  test.setTimeout(8 * 60 * 1000);
  const n = mpNum('MPE');
  test.skip((await invoiceState(page, n)).status !== 'PENDING', 'the invoice is not Pending any more');
  const cards = page.waitForResponse((r) => /business-card\/getBusinessCardsByBusinessId/.test(r.url()), { timeout: 40000 });
  await page.goto('/freightForwarders/transaction');
  await cards;
  await page.waitForTimeout(1000);
  while ((await page.locator('button.delete-btn').count()) > 0) {
    const before = await page.locator('button.delete-btn').count();
    await page.locator('button.delete-btn').first().click();
    await page.locator('.swal2-confirm').click();
    await expect.poll(() => page.locator('button.delete-btn').count(), { timeout: 20000 }).toBeLessThan(before);
  }
  await expect(page.getByText('No card has been saved.')).toBeVisible();
  const row = await findRow(page, n);
  await openRowMenu(page, row);
  await menuItem(row, 'Make Payment').click();
  await paymentDialog(page).getByRole('button', { name: 'Proceed' }).click();
  const amount = amountDialog(page);
  await expect(amount).toBeVisible({ timeout: 20000 });
  await amount.getByText('Pay full amount').click();
  const popup = page.context().waitForEvent('page', { timeout: 30000 }).catch(() => null);
  await amount.getByRole('button', { name: 'Make Payment' }).click();
  const pay = (await popup) ?? page;
  await pay.waitForLoadState('domcontentloaded').catch(() => undefined);
  await expect.poll(async () => { const h = hppOf(pay); return h ? await h.locator('input[name=number]').count().catch(() => 0) : 0; }, { timeout: 60000, intervals: [1000] }).toBeGreaterThan(0);
  const body = (await pay.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: 'url ' + pay.url().replace(/[0-9a-f-]{36}/, '<uuid>') + ' | ' + body.slice(0, 400) });
  expect(body).toContain('Invoice #' + n);
  expect(body).toContain('PENDING');
  expect(body).toMatch(/Paying Amount\s*10/);
  const hpp = hppOf(pay)!;
  await fillPayForm(hpp);
  await expect(payButton(hpp)).toHaveText('Pay 10.00 AED');
  await pressPay(hpp);
  expect(await acsAnswer(pay, ACS_NOT_AUTH)).toBe(true);
  await expect.poll(async () => ((await hppOf(pay)?.locator('body').innerText().catch(() => '')) ?? '').replace(/\s+/g, ' '), { timeout: 60000 }).toMatch(/denied|declin|fail|not authenticated|unable|try again/i);
  await page.waitForTimeout(3000);
  expect((await invoiceState(page, n)).status, 'a denied card pays nothing').toBe('PENDING');
});
