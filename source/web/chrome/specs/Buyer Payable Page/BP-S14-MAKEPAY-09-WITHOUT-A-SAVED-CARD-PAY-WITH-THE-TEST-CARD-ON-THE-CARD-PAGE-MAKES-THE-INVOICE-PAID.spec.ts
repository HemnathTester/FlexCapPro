import { test, expect, amountDialog, findRow, openRowMenu, menuItem, paymentDialog, mpNum, MP_PREFIX, invoiceState, hppOf, fillPayForm, payButton, pressPay, acsAnswer, ACS_YES } from './_support/payable';

// Manual: extra (Make Payment when the Buyer has no saved card, success). REAL PAYMENT of the spare invoice MPE with the Geidea test card (owner approved 2026-10-26). Needs BP_MP_PREFIX and BP_NOCARD=yes (no card must be saved: it runs after BP-S14-MAKEPAY-08).
test("BP-S14-MAKEPAY-09-WITHOUT-A-SAVED-CARD-PAY-WITH-THE-TEST-CARD-ON-THE-CARD-PAGE-MAKES-THE-INVOICE-PAID Without a saved card Make Payment > Proceed opens the card page; the test card with 3-D Secure (Y) approves the payment and the invoice becomes PAID", async ({ page }) => {
  test.skip(!MP_PREFIX || process.env.BP_NOCARD !== 'yes', 'BP_MP_PREFIX and BP_NOCARD=yes are not set');
  test.setTimeout(8 * 60 * 1000);
  const n = mpNum('MPE');
  test.skip((await invoiceState(page, n)).status !== 'PENDING', 'the invoice is not Pending any more');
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
  const hpp = hppOf(pay)!;
  await fillPayForm(hpp);
  await expect(payButton(hpp)).toHaveText('Pay 10.00 AED');
  await pressPay(hpp);
  expect(await acsAnswer(pay, ACS_YES)).toBe(true);
  await expect.poll(async () => ((await hppOf(pay)?.locator('body').innerText().catch(() => '')) ?? '').replace(/\s+/g, ' '), { timeout: 60000 }).toMatch(/Transaction approved/);
  await expect.poll(async () => (await invoiceState(page, n)).status, { timeout: 90000, intervals: [3000] }).toBe('PAID');
  expect((await invoiceState(page, n)).paid).toBe(10);
});
