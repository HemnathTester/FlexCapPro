import { test, expect, openPayables, payFilter, gridInvoice, invoiceData, openPayPage, fillPayForm, payButton, payBlocked, pressPay, pressCancel, acsAnswer, acsOf, hppOf, payRows, payShowing, parseAmount, apiGet, PAY_INVOICE, PAY_TEST_CARD, ACS_YES, ACS_NOT_AUTH, ACS_UNAVAILABLE } from './_support/payable';

// Manual: extra (owner rule: no payment after the threshold days).
test("BP-S8-LATE-01-PRODUBAI-AIRLINES-WHOLE-AMOUNT The pay link of a Pending invoice past its threshold (PRODUBAI AIRLINES, whole amount) is refused and no card form opens", async ({ page, browser }) => {
  test.setTimeout(5 * 60 * 1000);
  const pay = await openPayables(page);
  const today = new Date().toISOString().slice(0, 10);
  const late = (pay.invoices as any[]).filter((i) => i.invoiceStatus === 'PENDING' && i.thresholdDate < today);
  expect(late.length, 'there are Pending invoices past their threshold').toBeGreaterThan(0);
  const pick = ((late) => late.find((i) => i.businessLegalName === 'PRODUBAI AIRLINES' && i.pendingAmount === i.invoiceAmount))(late);
  test.skip(!pick, 'no invoice of this kind is left');
  const data = await invoiceData(page, pick.invoiceNumber);
  const ctx = await browser.newContext({ baseURL: process.env.BASE_URL });
  const p = await ctx.newPage();
  const starts: string[] = [];
  p.on('response', async (r) => { if (/payment-link\//.test(r.url())) starts.push(r.status() + ' ' + (await r.text().catch(() => '')).slice(0, 160)); });
  await p.goto(data.paymentLink);
  await p.waitForTimeout(15000);
  const text = (await p.locator('body').innerText()).replace(/\s+/g, ' ');
  test.info().annotations.push({ type: 'observed', description: pick.invoiceNumber + ' (threshold ' + pick.thresholdDate + '): ' + text.slice(0, 200) + ' | ' + starts.join(' | ') });
  expect(hppOf(p), 'no card form may open after the threshold').toBeUndefined();
  expect(text).toMatch(/Payment Link Error|Unable to start payment/);
  await ctx.close();
});
