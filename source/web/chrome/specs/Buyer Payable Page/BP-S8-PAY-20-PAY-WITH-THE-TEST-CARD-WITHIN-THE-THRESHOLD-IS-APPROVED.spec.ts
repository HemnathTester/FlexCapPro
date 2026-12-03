import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: TC_PAY_048, TC_PAY_049, TC_PAY_050, TC_PAY_051. REAL PAYMENT of one fresh invoice (owner approved 2026-10-23). It runs once per invoice. Executed on 2026-10-23 for QAPAYMVKKPMQE: the payment was approved (10.00 AED); that run stopped at the final click because the page redirected by itself and the frame was detached, which the script now tolerates.
test("BP-S8-PAY-20-PAY-WITH-THE-TEST-CARD-WITHIN-THE-THRESHOLD-IS-APPROVED Paying the Pending invoice within its threshold days with the Geidea test card and 3-D Secure (Y): the invoice is Pending while 3-D Secure runs and the payment is approved with the amount, order and reference shown", async ({ page, browser }) => {
  test.skip(!PAY_INVOICE, 'BP_PAY_INVOICE is not set: the real payment checks need a Pending invoice that is still within its threshold (see the Plan)');
  test.setTimeout(5 * 60 * 1000);
  const { row } = await gridInvoice(page, PAY_INVOICE);
  test.skip(!row || row.invoiceStatus !== 'PENDING', 'the invoice is not Pending any more (it was paid)');
  const data = await invoiceData(page, PAY_INVOICE);
  const { ctx, page: pay, hpp } = await openPayPage(browser, data.paymentLink);
  await fillPayForm(hpp);
  await expect(payButton(hpp)).toHaveText('Pay ' + data.amount.toFixed(2) + ' ' + data.currency);
  await pressPay(hpp);
  await expect.poll(() => Boolean(acsOf(pay)), { timeout: 60000 }).toBe(true);
  await pay.screenshot({ path: test.info().outputPath('3ds.png') });
  const during = await invoiceData(page, PAY_INVOICE);
  expect(during.status, 'TC_PAY_049: Pending while 3-D Secure is in progress').toBe('PENDING');
  expect(await acsAnswer(pay, ACS_YES)).toBe(true);
  await expect.poll(async () => ((await hppOf(pay)?.locator('body').innerText().catch(() => '')) ?? '').replace(/\s+/g, ' '), { timeout: 60000 }).toMatch(/Transaction approved/);
  const done = ((await hppOf(pay)?.locator('body').innerText()) ?? '').replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: 'after 3-D Secure (Y): ' + done });
  expect(done).toContain('You will be redirected automatically to merchant website after 15 sec');
  expect(done).toMatch(/Operation Pay/);
  expect(done).toContain('Total ' + data.amount.toFixed(2) + ' ' + data.currency);
  expect(done).toMatch(/Geidea order ID [0-9a-f-]{36}/);
  expect(done).toMatch(/Merchant Reference ID [0-9a-f]{20,}/);
  await pay.screenshot({ path: test.info().outputPath('approved.png') });
  await expect(hppOf(pay)!.getByText(/Go to Merchant Website/i), 'TC_PAY_051: a way back is offered').toBeVisible();
  // either the link is pressed or the page redirects by itself after 15 seconds (the frame is then gone)
  await hppOf(pay)?.getByText(/Go to Merchant Website/i).click({ timeout: 5000 }).catch(() => undefined);
  await pay.waitForTimeout(8000);
  test.info().annotations.push({ type: 'observed', description: 'after the way back: ' + pay.url().replace(/[0-9a-f-]{36}/, '<uuid>') + ' | ' + (await pay.locator('body').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 200) });
  await ctx.close();
});
